// The five SQL tabs: Browse Data, Schema, Practice Questions, Best Practices and Playground.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useG } from '../../guide/state';
import type { CourseView } from '../../guide/Guide';
import { SideColumn, SideGroup, SideHeader, SideItem } from '../../ui/SideNav';
import { BEST_PRACTICES, LESSONS, PQ_CATS, PRACTICE_QUESTIONS, SCHEMA, SCHEMA_NOTES } from './content.js';
import { statementAtCursor } from './engine.js';
import { resetDb, run, set, ui, useDb, useStore, type Outcome, type ResultSet } from './db';

type Col = { name: string; type: string; pk?: boolean; fk?: string };
type Table = { name: string; icon: string; cols: Col[] };
type Item = { color: string; text: string };
type Note = { desc?: string; relationships?: Item[]; rules?: Item[] };
type Lesson = { title: string; desc: string; tip: string; query: string };
type Question = { cat: string; q: string; sol: string };
const TABLES = SCHEMA as Table[];
const NOTES = SCHEMA_NOTES as unknown as Record<string, Note>;
const EXAMPLES = LESSONS as Lesson[];
const QUESTIONS = PRACTICE_QUESTIONS as Question[];
const CATS = PQ_CATS as string[];
const plain = (s: string) => s.replace(/^[^A-Za-z]+/, '');

/** Called after every theory render: a Copy button on each code block. */
export function mountTheory(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('.t-code').forEach((block) => {
    if (block.querySelector('.copy-btn')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'copy-btn'; b.textContent = 'Copy';
    b.onclick = () => { navigator.clipboard.writeText(block.querySelector<HTMLElement>('.t-code-body')?.innerText ?? '').then(() => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy'; }, 1500); }, () => {}); };
    block.appendChild(b);
  });
}

/** The "try it" buttons under a theory chapter open the Playground with that example, with a way back. */
export function Bridge() {
  const g = useG();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('.try[data-pg]');
      if (!b) return;
      const i = +b.dataset.pg!;
      set({ lesson: i, play: EXAMPLES[i].query, back: +b.dataset.ch!, panel: false, playOut: null });
      g.setTab('play');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [g]);
  return null;
}

function ResultTable({ set: s, label }: { set: ResultSet; label: string }) {
  return (
    <div className="res-set">
      <div className="res-count">{label && <b>{label} · </b>}{s.values.length} row{s.values.length === 1 ? '' : 's'}</div>
      <div className="res-scroll" tabIndex={0}>
        <table className="result-table">
          <thead><tr>{s.columns.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
          <tbody>{s.values.map((row, r) => <tr key={r}>{row.map((v, i) => <td key={i} className={v === null ? 'result-null' : typeof v === 'number' ? 'result-num' : undefined}>{v === null ? 'NULL' : v}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

function Results({ out, hint }: { out: Outcome | null; hint: string }) {
  if (!out) return <div className="res-note">{hint}</div>;
  return (<>
    {out.sets.map((s, i) => <ResultTable key={i} set={s} label={out.sets.length > 1 ? `Result ${i + 1}` : ''} />)}
    {out.empty && <div className="res-note">Query returned no rows.</div>}
    {out.message && <div className="success-msg" role="status">{out.message}</div>}
    {out.error && <div className="error-msg" role="alert">Error: {out.error}</div>}
  </>);
}

const Loading = ({ error }: { error: string }) => <div className="res-note" role="status">{error ? `Could not start the SQL engine: ${error}` : 'Loading SQL engine…'}</div>;

function BrowseData() {
  const { db, error } = useDb();
  const version = useStore();
  const data = useMemo(() => TABLES.map((t) => {
    try { return { t, rows: db?.exec(`SELECT * FROM ${t.name}`)[0] ?? { columns: t.cols.map((c) => c.name), values: [] } }; } catch { return { t, rows: null }; }
  }), [db, version]);
  return (
    <div className="pane dbm" tabIndex={0}>
      <h1 className="t-h1">Browse Data</h1>
      {!db ? <Loading error={error} /> : data.map(({ t, rows }) => (
        <section key={t.name} className="data-table">
          <h2><span aria-hidden="true">{t.icon}</span> {t.name}</h2>
          {rows ? <ResultTable set={rows} label="" /> : <div className="res-note">This table was dropped. Reset the database to restore it.</div>}
        </section>
      ))}
      {db && <div className="bar"><button type="button" className="btn ghost" onClick={resetDb}>Reset DB</button></div>}
    </div>
  );
}

function SchemaCard({ t }: { t: Table }) {
  const [back, setBack] = useState(false);
  const n = NOTES[t.name] ?? {};
  const list = (title: string, items?: Item[]) => !!items?.length && (<>
    <div className="schema-back-section">{title}</div>
    <ul className="dots">{items.map((x, i) => <li key={i} className={x.color || undefined} dangerouslySetInnerHTML={{ __html: x.text }} />)}</ul>
  </>);
  return (
    <div className="flip" role="button" tabIndex={0} aria-pressed={back} onClick={() => setBack(!back)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setBack(!back); } }}>
      <div className="flip-head"><span><span aria-hidden="true">{t.icon}</span> {t.name}</span><span className="flip-badge">{back ? 'Back' : 'Explain'}</span></div>
      {back ? (<div>
        {n.desc && <p className="schema-desc" dangerouslySetInnerHTML={{ __html: n.desc }} />}
        {list('Relationships', n.relationships)}
        {list('Rules', n.rules)}
      </div>) : t.cols.map((c) => (
        <div key={c.name} className="schema-col">
          <span className="cn">{c.name}</span>
          {c.pk && <span className="key pk">PK</span>}{c.fk && <span className="key fk" title={`References ${c.fk}`}>FK</span>}
          <span className="ct">{c.type}</span>
        </div>
      ))}
    </div>
  );
}

function Schema() {
  return (
    <div className="pane dbm" tabIndex={0}>
      <h1 className="t-h1">Schema</h1>
      <div className="sub">Tap a table to read what it stores, how it links and what to watch for.</div>
      <div className="cardgrid">{TABLES.map((t) => <SchemaCard key={t.name} t={t} />)}</div>
    </div>
  );
}

function BestPractices() {
  const html = useMemo(() => ({ __html: (BEST_PRACTICES as string)
    .replace(/<div class="bp-page-title">[\s\S]*?<\/div>\s*/, '')
    .replace(/<div class="bp-card">/g, '<div class="bp-card" role="button" tabindex="0" aria-pressed="false">')
    .replace(/(bp-section-header">)[^A-Za-z<]+/g, '$1')
    .replace(/examples →/g, 'Examples').replace(/← back/g, 'Back')
    .replace(/ style="display:none"/g, '') }), []);
  const flip = (e: React.SyntheticEvent) => {
    const card = (e.target as HTMLElement).closest('.bp-card');
    if (card) card.setAttribute('aria-pressed', String(card.classList.toggle('flipped')));
  };
  return (
    <div className="pane dbm" tabIndex={0}>
      <h1 className="t-h1">Best Practices</h1>
      <div className="sub">AdSphere quick reference. Tap any card to see code examples.</div>
      <div onClick={(e) => { if (!window.getSelection()?.toString()) flip(e); }} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(e); } }} dangerouslySetInnerHTML={html} />
    </div>
  );
}

/** Editor with line numbers. Ctrl+Enter runs the statement at the cursor, Ctrl+Shift+Enter runs everything. */
function Editor({ value, onChange, onRun, label }: { value: string; onChange: (v: string) => void; onRun: (sql: string, all: boolean) => void; label: string }) {
  const nums = useRef<HTMLPreElement>(null);
  const lines = value.split('\n').length;
  return (
    <div className="sqled">
      <pre ref={nums} className="sqled-nums" aria-hidden="true">{Array.from({ length: lines }, (_, i) => i + 1).join('\n')}</pre>
      <textarea aria-label={label} spellCheck={false} autoCapitalize="off" autoCorrect="off" wrap="off" value={value} placeholder={'-- Write your SQL here\nSELECT * FROM advertiser;'}
        onChange={(e) => onChange(e.target.value)} onScroll={(e) => { if (nums.current) nums.current.scrollTop = e.currentTarget.scrollTop; }}
        onKeyDown={(e) => {
          if (!(e.ctrlKey || e.metaKey) || e.key !== 'Enter') return;
          e.preventDefault();
          // a procedure or trigger only makes sense as a whole script
          const whole = e.shiftKey || /\bDELIMITER\b/i.test(value);
          onRun(whole ? value : (statementAtCursor(value, e.currentTarget.selectionStart) as string), whole);
        }} />
    </div>
  );
}

function Playground() {
  useStore();
  const g = useG();
  const { db, error } = useDb();
  const lesson: Lesson | undefined = EXAMPLES[ui.lesson];
  const go = (sql: string, all: boolean) => set({ playOut: run(sql, all) });
  return (
    <div className="pane dbm" tabIndex={0}>
      <h1 className="t-h1">Playground</h1>
      <label className="picker"><span>Example</span>
        <select value={ui.lesson} onChange={(e) => { const i = +e.target.value; set({ lesson: i, play: i < 0 ? '' : EXAMPLES[i].query, panel: true, playOut: null, back: 0 }); }}>
          <option value={-1}>Blank editor</option>
          {EXAMPLES.map((l, i) => <option key={i} value={i}>{l.title}</option>)}
        </select>
      </label>
      {lesson && (
        <div className="lesson">
          <div className="lesson-head"><b>{lesson.title}</b><button type="button" className="btn ghost" aria-expanded={ui.panel} onClick={() => set({ panel: !ui.panel })}>{ui.panel ? 'Hide' : 'Show'}</button></div>
          {ui.panel && (<><p>{lesson.desc}</p><pre tabIndex={0}>{lesson.tip}</pre></>)}
        </div>
      )}
      <div className="bar">
        {ui.back > 0 && <button type="button" className="btn ghost" onClick={() => { const n = ui.back; set({ back: 0 }); g.openChapter(n); }}>Back to theory</button>}
        <button type="button" className="btn ghost" onClick={() => { resetDb(); set({ playOut: null }); }}>Reset DB</button>
        <button type="button" className="btn run" disabled={!db} onClick={() => go(ui.play, true)}>Run all</button>
      </div>
      <Editor label="SQL editor" value={ui.play} onChange={(v) => set({ play: v })} onRun={go} />
      <div className="hintline">Ctrl+Enter runs the statement at the cursor · Ctrl+Shift+Enter runs all</div>
      <h2 className="res-title">Results</h2>
      <div aria-live="polite">{!db ? <Loading error={error} /> : <Results out={ui.playOut} hint="Run a query to see results here." />}</div>
    </div>
  );
}

const inCat = (c: number) => QUESTIONS.filter((q) => q.cat === CATS[c]);
const pick = (cat: number, q: number, view = ui.view) => set({ cat, q, view, sql: view ? inCat(cat)[q].sol : '', sol: false, qOut: null });

function PracticeNav() {
  useStore();
  const g = useG();
  return (<>
    <SideHeader>Practice questions</SideHeader>
    {CATS.map((c, ci) => (
      <SideGroup key={c} title={plain(c)}>
        {inCat(ci).map((q, i) => <SideItem key={i} raw num={i + 1} title={q.q.replace(/</g, '&lt;').slice(0, 60) + (q.q.length > 60 ? '…' : '')} on={ui.cat === ci && ui.q === i} onClick={() => { pick(ci, i); g.setNavOpen(false); }} />)}
      </SideGroup>
    ))}
  </>);
}

function Practice() {
  useStore();
  const { db, error } = useDb();
  const list = inCat(ui.cat);
  const q = list[ui.q];
  const pane = useRef<HTMLDivElement>(null);
  useEffect(() => { pane.current?.scrollTo({ top: 0 }); }, [ui.cat, ui.q]);
  const go = (sql: string, all: boolean) => set({ qOut: run(sql, all) });
  const step = (d: number) => {
    let c = ui.cat, i = ui.q + d;
    if (i < 0) { c--; if (c < 0) return; i = inCat(c).length - 1; } else if (i >= list.length) { c++; if (c >= CATS.length) return; i = 0; }
    pick(c, i);
  };
  return (<>
    <SideColumn label="Questions"><PracticeNav /></SideColumn>
    <div ref={pane} className="pane dbm" tabIndex={0}>
      <div className="q-label">{plain(CATS[ui.cat])} · Question {ui.q + 1} of {list.length}</div>
      <div className="q-text" dangerouslySetInnerHTML={{ __html: q.q }} />
      <div className="bar">
        <div className="seg" role="group" aria-label="Editor mode">
          <button type="button" aria-pressed={!ui.view} onClick={() => pick(ui.cat, ui.q, false)}>Practice</button>
          <button type="button" aria-pressed={ui.view} onClick={() => pick(ui.cat, ui.q, true)}>View</button>
        </div>
        <button type="button" className="btn ghost" onClick={() => { resetDb(); set({ qOut: null }); }}>Reset DB</button>
        <button type="button" className="btn run" disabled={!db} onClick={() => go(ui.sql, true)}>Run</button>
      </div>
      <Editor label="Your answer" value={ui.sql} onChange={(v) => set({ sql: v })} onRun={go} />
      <div className="hintline">Ctrl+Enter runs the statement at the cursor</div>
      <button type="button" className="btn ghost" aria-expanded={ui.sol} onClick={() => set({ sol: !ui.sol })}>{ui.sol ? 'Hide solution' : 'Show solution'}</button>
      {ui.sol && (
        <div className="solution">
          <pre tabIndex={0}>{q.sol}</pre>
          <button type="button" className="btn" disabled={!db} onClick={() => set({ sql: q.sol, qOut: run(q.sol, true) })}>Run solution</button>
        </div>
      )}
      <h2 className="res-title">Results</h2>
      <div aria-live="polite">{!db ? <Loading error={error} /> : <Results out={ui.qOut} hint="Run a query to see results." />}</div>
      <div className="stepper">
        <button type="button" className="btn ghost" disabled={ui.cat === 0 && ui.q === 0} onClick={() => step(-1)}>Previous</button>
        <button type="button" className="btn ghost" disabled={ui.cat === CATS.length - 1 && ui.q === list.length - 1} onClick={() => step(1)}>Next</button>
      </div>
    </div>
  </>);
}

export const VIEWS: CourseView[] = [
  { key: 'data', ico: '🗃', label: 'Browse', x: ' Data', View: BrowseData },
  { key: 'schema', ico: '📐', label: 'Schema', x: '', View: Schema },
  { key: 'sql', ico: '🧠', label: 'Practice', x: ' Questions', View: Practice, Nav: PracticeNav },
  { key: 'best', ico: '👍', label: 'Best', x: ' Practices', View: BestPractices },
  { key: 'play', ico: '⚡', label: 'Playground', x: '', View: Playground },
];
