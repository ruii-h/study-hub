// The SQL tabs: Browse Data, Schema, Exercises (University schema only), Practice Questions, Best Practices and Playground.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { motion } from 'framer-motion';
import { useG } from '../../guide/state';
import { enter, fade, riseSwap, slideX } from '../../guide/motion';
import FlipCard from '../../ui/FlipCard';
import type { CourseView } from '../../guide/Guide';
import { SideGroup, SideHeader, SideItem } from '../../ui/SideNav';
import { ACTIVE, SCHEMAS, chooseSchema, onSchema } from './active.js';
import { statementAtCursor } from './engine.js';
import { resetDb, run, set, ui, useDb, useStore, type Bank, type Outcome, type ResultSet } from './db';

type Col = { name: string; type: string; pk?: boolean; fk?: string };
type Table = { name: string; icon: string; cols: Col[] };
type Item = { color: string; text: string };
type Note = { desc?: string; relationships?: Item[]; rules?: Item[] };
type Lesson = { title: string; desc: string; tip: string; query: string };
type Question = { cat: string; q: string; sol: string };
// the chosen schema's content; refilled by load() when the schema changes
let TABLES: Table[], NOTES: Record<string, Note>, EXAMPLES: Lesson[], BEST_PRACTICES: string, FIRST: string;
const plain = (s: string) => s.replace(/^[^A-Za-z]+/, '');
/** A long question reads better with one sentence per line, and (a) (b) parts on their own lines. */
const lineBreaks = (q: string) => q.length < 140 || q.includes('<br>') ? q : q.replace(/([.?!])\s+(?=[A-Z(])/g, '$1<br>').replace(/;?\s+(?=\([a-d]\)\s)/g, '<br>');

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

/** A plain cover with a spinner while the whole page is rebuilt behind it. It sits on <body>, so the rebuild cannot remove it. */
function cover() {
  const el = document.createElement('div');
  el.className = 'fixed inset-0 z-[999] grid place-items-center bg-bg transition-opacity duration-200 opacity-0';
  el.setAttribute('role', 'status');
  el.innerHTML = '<span class="size-10 animate-spin rounded-full border-4 border-solid border-line border-t-accent"></span><span class="sr-only">Loading…</span>';
  document.body.appendChild(el);
  void el.offsetWidth; // so the fade in runs
  el.classList.remove('opacity-0');
  return el;
}

/** Swaps the whole course between the two schemas and the Non-SQL theory, behind a loading cover. */
export function SchemaSwitch() {
  const swap = (key: string) => {
    if (key === ACTIVE.key) return;
    const el = cover();
    // the cover is solid after 200ms, by which time the open tab has also been saved (150ms delay)
    setTimeout(() => {
      flushSync(() => chooseSchema(key));
      setTimeout(() => { el.classList.add('opacity-0'); setTimeout(() => el.remove(), 220); }, 350);
    }, 220);
  };
  return (
    <div className="sq-schemas" role="group" aria-label="Database schema">
      {SCHEMAS.map((s) => (
        <button key={s.key} type="button" aria-pressed={s.key === ACTIVE.key} onClick={() => swap(s.key)}>
          {s.key === ACTIVE.key && <i aria-hidden="true" />}{s.name}
        </button>))}
    </div>
  );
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
    <div className="pane dbm sq-data" tabIndex={0}>
      {!db ? <Loading error={error} /> : data.map(({ t, rows }) => (
        <section key={t.name} className="data-table">
          <h2><span aria-hidden="true">{t.icon}</span> {t.name}{rows && <span className="data-rows">{rows.values.length} rows</span>}</h2>
          {rows ? <ResultTable set={rows} label="" /> : <div className="res-note">This table was dropped. Reset the database to restore it.</div>}
        </section>
      ))}
      {db && <ResetButton />}
    </div>
  );
}

/**
 * Cards of different heights packed into columns, so a short card never leaves a hole under it.
 * Each card keeps its column when it is flipped.
 */
function Masonry({ min, items }: { min: number; items: { key: string; size: number; node: React.ReactNode }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current!;
    const fit = () => setN(Math.max(1, Math.floor((el.clientWidth + 16) / (min + 16))));
    fit();
    const o = new ResizeObserver(fit);
    o.observe(el);
    return () => o.disconnect();
  }, [min]);
  const cols = Array.from({ length: n }, () => ({ h: 0, nodes: [] as React.ReactNode[] }));
  for (const it of items) {
    const c = cols.reduce((a, b) => (b.h < a.h ? b : a));
    c.h += it.size;
    c.nodes.push(<div key={it.key}>{it.node}</div>);
  }
  return <div ref={ref} className="masonry">{cols.map((c, i) => <div key={i} className="masonry-col">{c.nodes}</div>)}</div>;
}

function SchemaCard({ t }: { t: Table }) {
  const n = NOTES[t.name] ?? {};
  const list = (title: string, items?: Item[]) => !!items?.length && (<>
    <div className="schema-back-section">{title}</div>
    <ul className="dots">{items.map((x, i) => <li key={i} className={x.color || undefined} dangerouslySetInnerHTML={{ __html: x.text }} />)}</ul>
  </>);
  const columns = t.cols.map((c) => (
    <div key={c.name} className="schema-col">
      <span className="cn">{c.name}{c.pk && <b className="pk"> PK</b>}{c.fk && <span className="fk"> →{c.fk}</span>}</span>
      <span className="ct">{c.type}</span>
    </div>
  ));
  const name = <span><span aria-hidden="true">{t.icon}</span> {t.name}</span>;
  if (!NOTES[t.name]) return <div className="bp-card flip still"><div className="flip-head">{name}</div>{columns}</div>;
  return (
    <FlipCard className="bp-card flip">
      {(back) => (<>
        <div className="flip-head">{name}<span className="flip-badge">{back ? '← Columns' : 'Explain →'}</span></div>
        {back ? (<div>
          {n.desc && <p className="schema-desc" dangerouslySetInnerHTML={{ __html: n.desc }} />}
          {list('Relationships', n.relationships)}
          {list('Key rules', n.rules)}
        </div>) : columns}
      </>)}
    </FlipCard>
  );
}

function Schema() {
  return (
    <div className="pane dbm sq-schema" tabIndex={0}>
      <Masonry min={280} items={TABLES.map((t) => ({ key: t.name, size: t.cols.length + 2, node: <SchemaCard t={t} /> }))} />
    </div>
  );
}

type BpSection = { title: string; cards: { front: string; back: string; size: number }[] };
function bpSections(): BpSection[] {
  const doc = new DOMParser().parseFromString(BEST_PRACTICES.replace(/examples →/g, 'Examples →').replace(/← back/g, '← Back').replace(/ style="display:none"/g, ''), 'text/html');
  const out: BpSection[] = [];
  doc.querySelectorAll('.bp-section-header, .bp-card').forEach((el) => {
    if (el.classList.contains('bp-section-header')) { out.push({ title: el.textContent!.trim(), cards: [] }); return; }
    if (!out.length) out.push({ title: '', cards: [] });
    out[out.length - 1].cards.push({ front: el.querySelector('.bp-card-front')!.innerHTML, back: el.querySelector('.bp-card-back')!.innerHTML, size: (el.querySelector('.bp-card-front')?.textContent?.length ?? 200) + 150 });
  });
  return out;
}

const BpCard = ({ front, back }: { front: string; back: string }) => (
  <FlipCard className="bp-card">{(turned) => <div dangerouslySetInnerHTML={{ __html: turned ? back : front }} />}</FlipCard>
);

function BestPractices() {
  const sections = useMemo(bpSections, []);
  return (
    <div className="pane dbm sq-best" tabIndex={0}>
      <div className="bp-title">📐 {ACTIVE.name} quick reference · tap any card to see code examples</div>
      {sections.map((s, i) => (
        <section key={i}>
          {s.title && <h2 className="bp-section-header">{s.title}</h2>}
          <Masonry min={340} items={s.cards.map((c, j) => ({ key: String(j), size: c.size, node: <BpCard front={c.front} back={c.back} /> }))} />
        </section>
      ))}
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
      <textarea aria-label={label} spellCheck={false} autoCapitalize="off" autoCorrect="off" wrap="off" value={value} placeholder={`-- Write your SQL here\nSELECT * FROM ${FIRST};`}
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

/** Reset DB, saying so for a moment once it has happened. */
function ResetButton({ onReset }: { onReset?: () => void }) {
  const [done, setDone] = useState(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1500); return () => clearTimeout(t); }, [done]);
  return <button type="button" className="btn ghost sm" onClick={() => { resetDb(); onReset?.(); setDone(true); }}>{done ? '✓ Done' : '↺ Reset DB'}</button>;
}

const runs = new WeakMap<Outcome, number>();
let runCount = 0;
/** A new number for every run, so each new result animates in. */
const runId = (o: Outcome) => { if (!runs.has(o)) runs.set(o, ++runCount); return runs.get(o)!; };

/** The Results strip and the table(s) under it. */
function ResultsPanel({ out, error, loading, hint }: { out: Outcome | null; error: string; loading: boolean; hint: React.ReactNode }) {
  const last = out?.sets[out.sets.length - 1];
  return (<>
    <div className="sq-strip"><b>Results</b>{last && <span className="sq-count">{last.values.length} row{last.values.length === 1 ? '' : 's'}</span>}</div>
    <div className="sq-results" aria-live="polite" tabIndex={0}>
      {loading ? <Loading error={error} /> : out ? <motion.div key={runId(out)} {...enter(riseSwap)}><Results out={out} hint="" /></motion.div> : <div className="sq-empty">{hint}</div>}
    </div>
  </>);
}

const EditorTitle = () => (
  <div className="sq-title"><b>SQL Editor</b><span className="sq-hint">Press <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to run the line at the cursor</span></div>
);

function Playground() {
  useStore();
  const g = useG();
  const { db, error } = useDb();
  const lesson: Lesson | undefined = EXAMPLES[ui.lesson];
  const [height, setHeight] = useState(220);
  const box = useRef<HTMLDivElement>(null);
  const size = (h: number) => setHeight(Math.min(600, Math.max(100, h)));
  const go = (sql: string, all: boolean) => set({ playOut: run(sql, all) });
  return (
    <div className="dbm sq">
      {lesson && (
        <div className={ui.panel ? 'sq-lesson' : 'sq-lesson closed'} tabIndex={0}>
          <div className="sq-lesson-head"><p>{ui.panel ? lesson.desc : 'About this example'}</p><button type="button" className="btn ghost sm" aria-expanded={ui.panel} onClick={() => set({ panel: !ui.panel })}>{ui.panel ? '▲ Hide' : '▼ Show'}</button></div>
          {ui.panel && <motion.pre key={ui.lesson} tabIndex={0} {...enter(fade)}>{lesson.tip}</motion.pre>}
        </div>
      )}
      <div className="sq-strip">
        {ui.back > 0 && <button type="button" className="btn ghost sm theory" onClick={() => { const n = ui.back; set({ back: 0 }); g.openChapter(n); }}>← Back to Theory</button>}
        <ResetButton onReset={() => set({ playOut: null })} />
        <select aria-label="Example" value={ui.lesson} onChange={(e) => { const i = +e.target.value; set({ lesson: i, play: i < 0 ? '' : EXAMPLES[i].query, panel: true, playOut: null, back: 0 }); }}>
          <option value={-1}>Blank editor</option>
          {EXAMPLES.map((l, i) => <option key={i} value={i}>{l.title}</option>)}
        </select>
        <EditorTitle />
        <button type="button" className="btn go sm run-all" disabled={!db} onClick={() => go(ui.play, true)}>▶ Run All</button>
      </div>
      <div ref={box} className="sq-play-editor" style={{ height }}>
        <Editor label="SQL editor" value={ui.play} onChange={(v) => set({ play: v })} onRun={go} />
      </div>
      <div className="sq-handle" role="separator" aria-orientation="horizontal" aria-label="Resize editor" aria-valuenow={height} tabIndex={0}
        onPointerDown={(e) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) size(e.clientY - box.current!.getBoundingClientRect().top); }}
        onKeyDown={(e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); size(height + (e.key === 'ArrowUp' ? -20 : 20)); } }} />
      <ResultsPanel out={ui.playOut} error={error} loading={!db} hint={<><span className="icon" aria-hidden="true">🗄️</span>Run a query to see results here<small>Try: SELECT * FROM {FIRST}</small></>} />
    </div>
  );
}

type QSet = { name: string; title: string; labels?: string[]; qs: { q: string; sol: string }[] };
type QBank = { id: 'pq' | 'ex'; header: string; sets: QSet[] };
type Exercise = { title: string; subtitle: string; qs: { label: string; question: string; solution: string }[] };
let PRACTICE: QBank, EXERCISES: QBank | null;

const put = (bank: QBank, patch: Partial<Bank>) => set({ [bank.id]: { ...ui[bank.id], ...patch } });
const pickIn = (bank: QBank, cat: number, q: number, view: boolean) => put(bank, { cat, q, view, sql: view ? bank.sets[cat].qs[q].sol : '', sol: false, out: null });

function BankNav({ bank }: { bank: QBank }) {
  useStore();
  const g = useG();
  const at = ui[bank.id];
  return (<>
    <SideHeader>{bank.header}</SideHeader>
    {bank.sets.map((c, ci) => (
      <SideGroup key={c.name} title={plain(c.name)}>
        {c.qs.map((q, i) => <SideItem key={i} raw num={c.labels?.[i] ?? i + 1} title={q.q.replace(/<br>/g, ' ').slice(0, 60) + (q.q.length > 60 ? '…' : '')} on={at.cat === ci && at.q === i} onClick={() => { pickIn(bank, ci, i, at.view); g.setNavOpen(false); }} />)}
      </SideGroup>
    ))}
  </>);
}

function BankPage({ bank }: { bank: QBank }) {
  useStore();
  const { db, error } = useDb();
  const at = ui[bank.id];
  const list = bank.sets[at.cat].qs;
  const q = list[at.q];
  const label = (i: number) => bank.sets[at.cat].labels?.[i] ?? String(i + 1).padStart(2, '0');
  const pick = (cat: number, i: number, view = at.view) => pickIn(bank, cat, i, view);
  const main = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    main.current?.scrollTo({ top: 0 });
    // keep the current question and category in view without moving the page
    const reveal = (box: HTMLElement | null, x: boolean) => {
      const el = box?.querySelector<HTMLElement>('[aria-current], [aria-selected=true]');
      if (!box || !el) return;
      const b = box.getBoundingClientRect(), r = el.getBoundingClientRect();
      if (x && (r.left < b.left || r.right > b.right)) box.scrollLeft += r.left - b.left - 16;
      if (!x && (r.top < b.top || r.bottom > b.bottom)) box.scrollTop += r.top - b.top - 16;
    };
    reveal(side.current, false);
    reveal(tabs.current, true);
  }, [at.cat, at.q]);
  const go = (sql: string, all: boolean) => put(bank, { out: run(sql, all) });
  const step = (d: number) => {
    let c = at.cat, i = at.q + d;
    if (i < 0) { c--; if (c < 0) return; i = bank.sets[c].qs.length - 1; } else if (i >= list.length) { c++; if (c >= bank.sets.length) return; i = 0; }
    pick(c, i);
  };
  return (
    <div className="dbm sq">
      <div className="sq-tabs">
        <div ref={tabs} className="sq-cats" role="tablist" aria-label="Question category">
          {bank.sets.map((c, i) => <button key={c.name} type="button" role="tab" aria-selected={at.cat === i} onClick={() => pick(i, 0)}>{c.name}</button>)}
        </div>
        <div className="sq-mode" role="group" aria-label="Editor mode">
          <button type="button" aria-pressed={!at.view} onClick={() => pick(at.cat, at.q, false)}>✏ Practice</button>
          <button type="button" aria-pressed={at.view} onClick={() => pick(at.cat, at.q, true)}>👁 View</button>
        </div>
      </div>
      <div className="sq-body">
        <div ref={side} className="sq-list" role="navigation" aria-label="Questions">
          <motion.div key={at.cat} {...enter(slideX)}>
          {list.map((x, i) => (
            <button key={i} type="button" aria-current={at.q === i ? 'true' : undefined} onClick={() => pick(at.cat, i)}>
              <b>{label(i)}</b><span dangerouslySetInnerHTML={{ __html: x.q }} />
            </button>
          ))}
          </motion.div>
        </div>
        <div ref={main} className="sq-main">
          <div className="sq-question">
            <motion.div key={at.cat + '-' + at.q} {...enter(slideX)}>
            <div className="q-label">Question {bank.sets[at.cat].labels ? label(at.q) : `${at.q + 1} of ${list.length}`} — {bank.sets[at.cat].title}</div>
            <div className="q-text" dangerouslySetInnerHTML={{ __html: lineBreaks(q.q) }} />
            </motion.div>
          </div>
          <div className="sq-strip">
            <ResetButton onReset={() => put(bank, { out: null })} />
            <EditorTitle />
          </div>
          <div className="sq-q-editor"><Editor label="Your answer" value={at.sql} onChange={(v) => put(bank, { sql: v })} onRun={go} /></div>
          <div className="sq-toolbar">
            <button type="button" className="btn sm" disabled={!db} onClick={() => go(at.sql, true)}>▶ Run</button>
            <button type="button" className="btn ghost sm" aria-expanded={at.sol} onClick={() => put(bank, { sol: !at.sol })}>{at.sol ? 'Hide Solution' : 'Show Solution'}</button>
            <span className="sq-hint">Ctrl+Enter to run</span>
            <span className="sq-step">
              <button type="button" className="btn ghost sm" aria-label="Previous question" disabled={at.cat === 0 && at.q === 0} onClick={() => step(-1)}>‹</button>
              <button type="button" className="btn ghost sm" aria-label="Next question" disabled={at.cat === bank.sets.length - 1 && at.q === list.length - 1} onClick={() => step(1)}>›</button>
            </span>
          </div>
          {at.sol && (
            <motion.div className="sq-solution" {...enter(fade)}>
              <div className="sq-sol-head"><b>✦ Solution</b><button type="button" className="btn ghost sm" disabled={!db} onClick={() => put(bank, { sql: q.sol, out: run(q.sol, true) })}>▶ Run solution</button></div>
              <pre tabIndex={0}>{q.sol}</pre>
            </motion.div>
          )}
          <ResultsPanel out={at.out} error={error} loading={!db} hint="Run a query to see results" />
        </div>
      </div>
    </div>
  );
}

const Practice = () => <BankPage bank={PRACTICE} />;
const PracticeNav = () => <BankNav bank={PRACTICE} />;
const Exercises = () => <BankPage key="ex" bank={EXERCISES!} />;
const ExercisesNav = () => <BankNav bank={EXERCISES!} />;

/** The Exercises tab on a schema without exercises: says where they are and goes there. */
function ExercisesElsewhere() {
  const there = SCHEMAS.find((s) => 'EXERCISES' in s.data)!;
  const go = () => { const apply = () => flushSync(() => chooseSchema(there.key)); if (document.startViewTransition) document.startViewTransition(apply); else apply(); };
  return (
    <div className="pane dbm sq-elsewhere" tabIndex={0}>
      <span aria-hidden="true">📝</span>
      <h2>Exercises use the {there.name} database</h2>
      <p>{ACTIVE.name} has no exercise sets. Switch to {there.name} to work through them.</p>
      <button type="button" className="btn" onClick={go}>Switch to {there.name}</button>
    </div>
  );
}
const NoNav = () => <SideHeader>Exercises</SideHeader>;

export let VIEWS: CourseView[];

function load() {
  const data = ACTIVE.data as Record<string, unknown>;
  if (!data.SCHEMA) { VIEWS = []; return; } // Non-SQL theory: the theory tab only
  TABLES = data.SCHEMA as Table[];
  NOTES = (data.SCHEMA_NOTES ?? {}) as Record<string, Note>;
  EXAMPLES = data.LESSONS as Lesson[];
  BEST_PRACTICES = data.BEST_PRACTICES as string;
  FIRST = TABLES[0].name;
  const questions = data.PRACTICE_QUESTIONS as Question[];
  PRACTICE = { id: 'pq', header: 'Practice questions', sets: (data.PQ_CATS as string[]).map((c) => ({ name: c, title: c, qs: questions.filter((q) => q.cat === c) })) };
  EXERCISES = data.EXERCISES ? { id: 'ex', header: 'Exercises', sets: Object.values(data.EXERCISES as Record<string, Exercise>).map((x) => ({
    name: x.title.startsWith('Extra') ? `${x.title.replace('Extra ', '')} — ${x.subtitle}` : x.title, title: x.subtitle,
    labels: x.qs.map((q) => q.label.toUpperCase()), qs: x.qs.map((q) => ({ q: q.question.replace(/</g, '&lt;').replace(/\n/g, '<br>'), sol: q.solution })),
  })) } : null;
  VIEWS = [
    { key: 'data', ico: '🗃', label: 'Browse', x: ' Data', View: BrowseData },
    { key: 'schema', ico: '📐', label: 'Schema', x: '', View: Schema },
    { key: 'ex', ico: '📝', label: 'Exercises', x: '', View: EXERCISES ? Exercises : ExercisesElsewhere, Nav: EXERCISES ? ExercisesNav : NoNav },
    { key: 'sql', ico: '🧠', label: 'Practice', x: ' Questions', View: Practice, Nav: PracticeNav },
    { key: 'best', ico: '👍', label: 'Best', x: ' Practices', View: BestPractices },
    { key: 'play', ico: '⚡', label: 'Playground', x: '', View: Playground },
  ];
}
load();
onSchema(load);
