import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSolutions } from './SolToggle';
import { SideGroup, SideHeader, SideItem } from '../ui/SideNav';
import PageHead from '../ui/PageHead';
import { AnimatePresence, motion } from 'framer-motion';
import type { CourseMeta } from '../courses/registry';
import { EXTRA } from './config';
import { GuideProvider, cardChap, lessonNo, scoreClass, unitOf, useG, type Data } from './state';
import Theory, { WikiLayer } from './Theory';
import Practice from './Practice';
import { Cards, Cheat } from './Cards';
import Past from './Past';
import Tutorials, { TutNav } from './Tutorials';
import Mocks, { MockNav } from './Mocks';
import { tabSwap } from './motion';
import { watchHighlight } from '../course/highlight';
import { watchSlideMarks } from '../ui/slideMark';
import { esc } from '../ui/html';
import { saveTheme } from '../ui/store';
import { COURSE_HELP, TAB_HELP } from './help';

const TAB_DEF: Record<string, [string, string, string]> = {
  theory: ['📖', 'Theory', ''], practice: ['🧠', 'Practice', ' Questions'], cards: ['🃏', 'Flashcards', ''],
  cheat: ['📌', 'Definitions', ''], tut: ['✏️', 'Tutorials', ' & Exercises'], mock: ['🎯', 'Exam', ' Practice'], ice: ['✏️', 'ICE', ' Exercises'], past: ['📝', 'Past', ' Exam'],
};

/** A tab a course brings itself (its own page and, optionally, its own side list). */
export type CourseView = { key: string; ico: string; label: string; x: string; View: React.ComponentType; Nav?: React.ComponentType };
const viewsOf = (api?: Record<string, any>): CourseView[] => api?.views ?? [];

const tabDef = (D: Data, t: string, views: CourseView[] = []): [string, string, string] => { const v = views.find((y) => y.key === t); if (v) return [v.ico, v.label, v.x]; const x = D.tabs?.find((y) => y.key === t); if (t === 'tut' && D.tutName) return ['📝', D.tutName, '']; if (t === 'past' && D.pastTitle) return ['📝', 'Past', ' Papers']; return x ? [x.ico, x.label, x.x] : TAB_DEF[t]; };

function navItem(ico: string, num: string | number, title: string, on: boolean, act: () => void, badge?: React.ReactNode) {
  return <SideItem key={String(num) + title} ico={ico} num={num} title={title} on={on} onClick={act} badge={badge} />;
}

/** Chapter lists, one per tab. Elements are stable React nodes, so clicking an item only changes classes and never rebuilds the list. */
export function SideList() {
  const g = useG();
  const { D, S, V, K, M, tab, cur, pqSel, pastSec, cch } = g;
  const grp = (groups: { t: string; ns: number[] }[] | [string, number[]][], fn: (n: number) => React.ReactNode) =>
    (groups as any[]).map((x, i) => { const t = Array.isArray(x) ? x[0] : x.t; const ns: number[] = Array.isArray(x) ? x[1] : x.ns; return (
      <SideGroup key={i} title={t}>{ns.map((n) => fn(n))}</SideGroup>); });
  const L = (n: number) => D.lessons.find((l) => l.n === n)!;
  const pqg = EXTRA[g.meta.id]?.pqg || D.pqg || D.groups.map((x) => [x.t, x.ns] as [string, number[]]);
  const mCount = Object.keys(M).length;
  const cnt: Record<number, number> = {};
  D.cards.forEach((c) => { const k = cardChap(c); cnt[k] = (cnt[k] || 0) + 1; });
  const sc = D.tabs?.find((x) => x.key === tab);
  const own = viewsOf(g.api).find((x) => x.key === tab);
  if (own?.Nav) return <own.Nav />;
  if (tab === 'tut') return <TutNav />;
  if (tab === 'mock') return <MockNav />;
  if (sc && sc.groups) return (<>
    <SideHeader>{sc.label + sc.x}</SideHeader>
    {grp(sc.groups, (n) => { const l = L(n); return navItem(l.icon, lessonNo(g.meta, l), l.title, cur === n, () => g.openChapter(n), V[n] ? <span className="rd" title="Read" aria-label="read">●</span> : null); })}
  </>);
  if (tab === 'practice') return (<>
    <SideHeader>{unitOf(g.meta) + ' quizzes'}</SideHeader>
    {navItem('🔁', '', 'Review my mistakes', pqSel === 'mx', () => g.setPqSel('mx'), mCount ? <span className="tq sc lo">{mCount}</span> : null)}
    {grp(pqg, (n) => { const qo = (D as any).qonly?.find((x: any) => x.n === n), l = qo ? null : L(n), s = S[n]; return navItem(qo ? '📝' : l!.icon, qo ? 'Q' : lessonNo(g.meta, l!), qo ? qo.title : l!.title, pqSel === n, () => g.setPqSel(n), s ? <span className={`tq sc ${scoreClass(s)}`}>{s.s}/{s.t}</span> : null); })}
    {D.selfq ? navItem('📝', '', 'Self-check Q&amp;A', pqSel === 'sc', () => g.setPqSel('sc')) : null}
  </>);
  if (tab === 'cards' || tab === 'cheat') return (<>
    <SideHeader>{tab === 'cards' ? `Flashcards by ${unitOf(g.meta).toLowerCase()}` : `Definitions by ${unitOf(g.meta).toLowerCase()}`}</SideHeader>
    {navItem('🗂️', '', `All ${unitOf(g.meta).toLowerCase()}s (${D.cards.length})`, !cch, () => g.setCch(0))}
    {grp(D.groups, (n) => { const l = L(n); if (!cnt[n]) return null; const kn = D.cards.reduce((a, c, i) => a + (cardChap(c) === n && K[i] ? 1 : 0), 0);
      return navItem(l.icon, lessonNo(g.meta, l), l.title, cch === n, () => g.setCch(n), tab === 'cards' ? <span className={`tq sc ${kn === cnt[n] ? 'ok' : 'mid'}`}>{kn}/{cnt[n]}</span> : <span className="tq sc mid">{cnt[n]}</span>); })}
  </>);
  if (tab === 'past' && D.secs) return (<>
    <SideHeader>{D.pastTitle || 'Past exam sections'}</SideHeader>
    {Object.keys(D.secs).map((k) => { const [a, b, label] = D.secs![k]; const mc = D.exam.mcq.filter((q) => q.n >= a && q.n <= b); const ans = mc.filter((q) => g.P[q.n] !== undefined).length;
      return navItem('', k.length > 2 ? '' : k, label.replace(/^Section [A-E] · /, ''), pastSec === k, () => g.setPastSec(k), mc.length ? <span className={`tq sc ${ans === mc.length ? 'ok' : 'mid'}`}>{ans}/{mc.length}</span> : null); })}
  </>);
  return (<>
    <SideHeader>{unitOf(g.meta) + 's'}</SideHeader>
    {grp(D.groups, (n) => { const l = L(n); return navItem(l.icon, lessonNo(g.meta, l), l.title, cur === n, () => g.openChapter(n), V[n] ? <span className="rd" title="Read" aria-label="read">●</span> : null); })}
  </>);
}

/** Previous / next entry of the side list of the open tab (chapters, questions, papers, files: whatever the list holds). */
function stepSide(dir: 1 | -1) {
  const items = [...document.querySelectorAll<HTMLButtonElement>('#mnav .theory-item')];
  const at = items.findIndex((b) => b.classList.contains('active'));
  const next = items[at < 0 ? (dir > 0 ? 0 : -1) : at + dir];
  if (!next) return;
  next.click();
  // keep the new entry in view inside the visible list, without moving the page
  requestAnimationFrame(() => document.querySelectorAll<HTMLElement>('.theory-nav .theory-item.active').forEach((el) => {
    const box = el.closest<HTMLElement>('.theory-nav');
    if (!box || !el.offsetParent || box.scrollHeight <= box.clientHeight) return;
    const r = el.getBoundingClientRect(), c = box.getBoundingClientRect();
    if (r.top < c.top) box.scrollTop -= c.top - r.top; else if (r.bottom > c.bottom) box.scrollTop += r.bottom - c.bottom;
  }));
}

function Search() {
  const g = useG();
  const api: any = g.api;
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const multi = !!api?.schema; // IS112: the search covers all three schemas and marks which is which
  const searchHint = 'Search all notes…  ( / )';
  const idx = useMemo(() => { g.wiki.buildIdx(); const own = g.wiki.getIdx() as any[]; return multi ? [...own.map((e) => ({ ...e, schema: api.schema, schemaName: api.schemaName })), ...(api.otherEntries() as any[])] : own; }, [g.wiki, g.api, multi]);
  const res = useMemo(() => {
    const v = q.trim().toLowerCase(); if (v.length < 2) return [];
    const terms = v.split(/\s+/); const out: { e: any; sc: number }[] = [];
    idx.forEach((e) => { const tl = e.title.toLowerCase(), x = e.text.toLowerCase(); let sc = 0; for (const t of terms) { const a = tl.includes(t), b = x.split(t).length - 1; if (!a && !b) { sc = 0; break; } sc += (a ? 6 : 0) + Math.min(b, 5); } if (sc) out.push({ e, sc: sc + (e.term ? 3 : 0) }); });
    return out.sort((a, b) => b.sc - a.sc).slice(0, multi ? 12 : 8);
  }, [q, idx, multi]);
  const snippet = (e: any) => { const terms = q.trim().toLowerCase().split(/\s+/); const p = e.text.toLowerCase().indexOf(terms[0]); let sh = esc(e.text.slice(Math.max(0, p - 50), p + 110)); terms.forEach((t) => { sh = sh.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return `…${sh}…`; };
  /** Open a result, leaving a Back step to where the reader was (in IS112 also across schemas). */
  const openHit = (e: any) => {
    const c = document.getElementById('theory-content'); const l = g.D.lessons.find((x) => x.n === g.cur);
    const inTheory = g.tab === 'theory' || g.D.tabs?.some((x) => x.key === g.tab && x.ns);
    const where = e.foreign ? ` · ${api.schemaName}` : '';
    const back = g.tab === 'tut' ? { tab: 'tut', sel: g.tutSel, y: c?.scrollTop || 0, label: 'Back to the tutorial' + where, up: null }
      : inTheory ? { tab: 'theory', sel: g.cur, y: c?.scrollTop || 0, label: 'Back to ' + (l ? g.wiki.wlChap(l) : 'the previous page') + where, up: g.back }
      : { tab: g.tab, sel: g.tab === 'practice' ? g.pqSel : g.cur, y: 0, label: 'Back' + where, up: null };
    const b = multi ? { ...back, schema: api.schema } : back;
    if (e.foreign) api.jump({ schema: e.schema, n: e.n, sec: e.id || undefined, q: q.trim(), back: b });
    else g.openChapter(e.n, { sec: e.id || undefined, q: q.trim(), back: b as any });
  };
  useEffect(() => { const f = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest('.searchbox')) setOpen(false); }; document.addEventListener('click', f); return () => document.removeEventListener('click', f); }, []);
  return (
    <div className="searchbox">
      <input id="q" type="search" placeholder={searchHint} aria-label={searchHint} autoComplete="off" aria-controls="sr" value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
        onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); (document.querySelector('#sr .sri') as HTMLElement)?.focus(); } }} />
      <div id="sr" role="listbox" hidden={!(open && q.trim().length >= 2)}
        onKeyDown={(e) => { const it = [...document.querySelectorAll<HTMLElement>('#sr .sri')]; const k = it.indexOf(document.activeElement as HTMLElement); if (e.key === 'ArrowDown') { e.preventDefault(); it[(k + 1) % it.length]?.focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); if (k <= 0) document.getElementById('q')?.focus(); else it[k - 1].focus(); } }}>
        {res.length ? res.map((r, i) => (
          <button key={i} role="option" className="sri" onClick={() => { setOpen(false); setQ(''); openHit(r.e); }}>
            <span className="srt">{r.e.term ? '🃏 ' : ''}{r.e.title}{multi && <span className={`srb srb-${r.e.schema}`}>{r.e.schemaName}</span>}</span><span className="src">Ch {r.e.n} · {r.e.term ? 'key term' : r.e.ch}</span><span className="srs" dangerouslySetInnerHTML={{ __html: snippet(r.e) }} />
          </button>)) : <div className="srn">No matches. Try a different word, or part of a word.</div>}
      </div>
    </div>
  );
}

function Help({ dlg }: { dlg: React.RefObject<HTMLDialogElement | null> }) {
  const g = useG();
  const [armed, setArmed] = useState(false);
  const tabs = useTabs();
  const views = viewsOf(g.api);
  const h = COURSE_HELP[g.meta.id];
  const unit = unitOf(g.meta).toLowerCase();
  return (
    <dialog id="help" ref={dlg} aria-labelledby="helph" onClose={() => setArmed(false)}>
      <h2 id="helph">How to use {g.meta.code}</h2>
      <p className="hk lead">{h.start}</p>
      <section className="htabs">
      <h3>The tabs</h3>
      <ul className="hl tabs" style={{ ['--cols' as string]: tabs.length <= 5 ? tabs.length : tabs.length === 6 ? 3 : 4 }}>{tabs.map((t, i) => { const [ico, a, b] = tabDef(g.D, t, views); return (
        <li key={t}><span className="hi" aria-hidden="true">{ico}</span><div><b>{a}{b}</b> <kbd>{i + 1}</kbd><span>{h.tabs[t] ?? TAB_HELP[t] ?? ''}</span></div></li>); })}</ul>
      </section>
      <div className="hcols">
      <section>
      <h3>Moving around</h3>
      <ul className="hl plain">
        <li>Every tab has a list of its own: {unit}s, questions, papers or files. On a phone, ☰ opens it. On a wider screen it sits on the left.</li>
        <li><kbd>←</kbd> <kbd>→</kbd> step to the previous or next entry of that list, on any tab that has one.</li>
        <li>Search (<kbd>/</kbd>) looks through every {unit} and opens the exact paragraph. A Back button takes you to where you were.</li>
        <li>A <b>●</b> beside a {unit} means you have read it. A score beside a quiz is your result. The top bar counts the {unit}s you have read.</li>
      </ul>
      </section>
      <section>
      <h3>Study tips for {g.meta.code}</h3>
      <ul className="hl plain">{h.tips.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <section>
      <h3>Keyboard</h3>
      <table className="keys"><tbody>
        <tr><td><kbd>←</kbd> <kbd>→</kbd></td><td>Previous / next entry in the side list</td></tr><tr><td><kbd>/</kbd></td><td>Search all notes</td></tr>
        <tr><td><kbd>t</kbd></td><td>Switch light / dark mode</td></tr><tr><td><kbd>1</kbd>–<kbd>{tabs.length}</kbd></td><td>Jump to a tab</td></tr>
        <tr><td><kbd>?</kbd></td><td>Open this help</td></tr><tr><td><kbd>Esc</kbd></td><td>Close search or this window</td></tr></tbody></table>
      <p className="hk">Key terms are shown in <b className="k-c">one colour</b> throughout, so bold coloured text always means “remember this term”. Your progress, scores and settings are saved in this browser only.</p>
      </section>
      </div>
      <div className="row">
        <button className="btn ghost" id="resetbtn" onClick={() => { if (!armed) { setArmed(true); setTimeout(() => setArmed(false), 4000); } else { g.resetAll(); setArmed(false); } }}>{armed ? 'Click again to confirm' : 'Reset my progress'}</button>
        <button className="btn" onClick={() => dlg.current?.close()}>Close</button>
      </div>
    </dialog>
  );
}

function useTabs() {
  const { D, meta, api } = useG();
  return useMemo(() => {
    const t = ['theory'];
    if (meta.tabs.includes('Practice')) t.push('practice');
    if (D.tuts?.length) t.push('tut');
    if (D.mocks?.length) t.push('mock');
    if (meta.tabs.includes('Flashcards')) t.push('cards');
    if (meta.tabs.includes('Definitions')) t.push('cheat');
    D.tabs?.forEach((x) => { if (!t.includes(x.key)) t.push(x.key); });
    if (D.ice) t.push('ice');
    if ((D.exam.mcq.length || D.exam.wr.length) && D.secs) t.push('past');
    viewsOf(api).forEach((v) => t.push(v.key));
    return t;
  }, [D, meta, api]);
}

function Ice() {
  const { D } = useG();
  const body = useRef<HTMLDivElement>(null);
  const html = useMemo(() => ({ __html: D.ice || '' }), [D.ice]);
  useSolutions(body, D.ice);
  return (
    <div className="pane" id="icem" tabIndex={0}>
      <PageHead title="In-class exercises (ICE)" solutions="tsol" />
      <div className="sub">Exercises from the weekly in-class sessions, grouped by chapter. Attempt each one first, then open the answer. Lab exercises are not included: they are meant to be run against test cases.</div>
      <div ref={body} dangerouslySetInnerHTML={html} />
    </div>
  );
}

function Shell({ meta }: { meta: CourseMeta }) {
  const g = useG();
  const { D, tab, V } = g;
  const tabs = useTabs();
  const dlg = useRef<HTMLDialogElement>(null);
  const { theme } = g;
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  // the remembered tab may not exist here (IS112 schemas share their settings): never draw it, even for the first render
  const known = tabs.includes(tab);
  useEffect(() => { if (!known) g.setTab('theory'); }, [known]); // eslint-disable-line
  // one marker under the open tab: measured here, slid by CSS
  const tablist = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const list = tablist.current!;
    const place = () => {
      const on = list.querySelector<HTMLElement>('.tab.active');
      if (!on?.offsetWidth) return;
      list.style.setProperty('--tab-x', on.offsetLeft + 'px');
      list.style.setProperty('--tab-w', on.offsetWidth + 'px');
    };
    place();
    const o = new ResizeObserver(place);
    [list, ...list.querySelectorAll('.tab')].forEach((e) => o.observe(e));
    return () => o.disconnect();
  }, [tab, tabs]);
  const chapters = D.lessons.filter((l) => g.tabOf(l.n) === 'theory'); // what the Theory tab lists
  const nRead = chapters.filter((l) => V[l.n]).length;
  const toggleTheme = () => { const next = theme === 'light' ? 'dark' : 'light'; saveTheme(next); g.patch('ST', (o) => ({ ...o, theme: next })); };
  useEffect(() => {
    const fit = () => document.documentElement.style.setProperty('--app-h', Math.round(window.visualViewport ? window.visualViewport.height * window.visualViewport.scale : innerHeight) + 'px');
    fit(); addEventListener('resize', fit); window.visualViewport?.addEventListener('resize', fit);
    return () => { removeEventListener('resize', fit); window.visualViewport?.removeEventListener('resize', fit); };
  }, []);
  // a tab with no list of its own shows the chapter list in the drawer: arrows must not jump away from it
  const own = viewsOf(g.api).find((v) => v.key === tab);
  const hasList = own ? !!own.Nav : ['practice', 'cards', 'cheat', 'tut', 'mock'].includes(tab) || (tab === 'past' && !!D.secs) || !!D.tabs?.find((x) => x.key === tab)?.groups || g.tabOf(g.cur) === tab;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement; const typing = /INPUT|TEXTAREA|SELECT/.test(tg.tagName) && (tg as HTMLInputElement).type !== 'checkbox';
      if (e.key === 'Escape') { g.setNavOpen(false); (document.getElementById('q') as HTMLInputElement)?.blur(); return; }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === '/') { e.preventDefault(); (document.getElementById('q') as HTMLInputElement)?.focus(); }
      else if (e.key === '?') dlg.current?.showModal();
      else if (e.key === 't') toggleTheme();
      else if (/^[1-9]$/.test(e.key) && tabs[+e.key - 1]) g.setTab(tabs[+e.key - 1]);
      else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && hasList && !tg.closest('.toc') && !tg.isContentEditable && !document.querySelector('dialog[open], .dz-box, .dg-x')) stepSide(e.key === 'ArrowRight' ? 1 : -1);
    };
    document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey);
  });
  return (<>
    <a className="skip" href="#main">Skip to content</a>
    <header className="top"><div className="topbar">
      <button id="menu" aria-label="Open menu" aria-expanded={g.navOpen} onClick={() => g.setNavOpen(!g.navOpen)}>☰</button>
      <a className="hubback" href="#/" aria-label="Back to all courses" title="All courses">⌂</a><div className="logo" title={`${meta.code} ${meta.title}`}>{meta.code} <span className="full">{meta.title}</span><span className="nick">{meta.nick}</span></div>
      <Search />
      <div className="topbar-right">
        {g.api?.TopAction && <g.api.TopAction />}
        <button id="theme" onClick={toggleTheme} aria-label="Switch between light and dark mode">{theme === 'light' ? 'Dark' : 'Light'}<span className="md"> Mode</span></button>
        <button id="helpbtn" aria-label="Help and keyboard shortcuts" onClick={() => dlg.current?.showModal()}>?</button>
        <div className="status-dot" aria-hidden="true" /><div className="status-text" id="stat" aria-live="polite">{nRead} / {chapters.length} read</div>
      </div>
    </div>
    <div id="pbar" role="progressbar" aria-label={`${unitOf(meta)}s read`} aria-valuemin={0} aria-valuemax={chapters.length} aria-valuenow={nRead}><i style={{ width: `${(nRead / chapters.length) * 100}%` }} /></div></header>
    <nav className="tab-bar" aria-label="Study sections"><div className="tablist" role="tablist" ref={tablist}>
      {tabs.map((t) => (
        <button key={t} className={`tab ${tab === t ? 'active' : ''}`} role="tab" aria-selected={tab === t} data-t={t} onClick={() => g.setTab(t)}>
          <span className="ti">{tabDef(D, t, viewsOf(g.api))[0]}</span><span className="tl">{tabDef(D, t, viewsOf(g.api))[1]}<span className="x">{tabDef(D, t, viewsOf(g.api))[2]}</span></span>
        </button>))}
      <span className="tab-line" aria-hidden="true" />
    </div></nav>
    <main id="main"><div id="content">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={known ? tab : 'theory'} className="tab-view active" role="tabpanel" id={'tab-' + tab}
          {...tabSwap}>
          {(!known || tab === 'theory' || !!D.tabs?.some((x) => x.key === tab && x.ns)) && <Theory />}
          {known && tab === 'practice' && <Practice />}
          {known && tab === 'tut' && <Tutorials />}
          {known && tab === 'mock' && <Mocks />}
          {known && tab === 'cards' && <Cards />}
          {tab === 'cheat' && !D.tabs?.some((x) => x.key === 'cheat') && <Cheat />}
          {known && tab === 'ice' && <Ice />}
          {known && tab === 'past' && <Past />}
          {viewsOf(g.api).map((v) => (v.key === tab ? <v.View key={v.key} /> : null))}
        </motion.div>
      </AnimatePresence>
    </div></main>
    <div className={`theory-nav ${g.navOpen ? 'open' : ''}`} id="mnav" role="navigation" tabIndex={0} aria-label="Menu"><SideList /></div>
    <div id="scrim" className={g.navOpen ? 'on' : ''} onClick={() => g.setNavOpen(false)} />
    <Help dlg={dlg} />
    <WikiLayer />
    {g.api?.Bridge && <g.api.Bridge />}
  </>);
}

export default function Guide({ meta, D, api }: { meta: CourseMeta; D: Data; api?: Record<string, any> }) {
  const data = useMemo(() => { const x = EXTRA[meta.id]; return x ? { ...D, secs: D.secs || x.secs, pastNote: D.pastNote || x.pastNote } : D; }, [D, meta.id]);
  // IDP lessons contain a few inline handlers (colour-contrast demo, chapter links)
  useEffect(() => {
    const w = window as any;
    if (meta.id === 'idp') {
      const $ = (s: string) => document.querySelector(s) as any;
      w.dm = {
        hsl() { const h = $('#dmH').value, s = $('#dmS').value, l = $('#dmL').value; $('#dmHv').textContent = h; $('#dmSv').textContent = s; $('#dmLv').textContent = l; $('#dmSw').style.background = `hsl(${h},${s}%,${l}%)`; },
        lum(hex: string) { const c = [1, 3, 5].map((i) => parseInt(hex.substr(i, 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; },
        cc() { const f = $('#dmCt').value, b = $('#dmCb').value, p = $('#dmCp'); p.style.color = f; p.style.background = b; const a = w.dm.lum(f), c = w.dm.lum(b), r = (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05); $('#dmCr').innerHTML = `<b>${r.toFixed(2)} : 1</b> &nbsp; ${r >= 4.5 ? '✅ passes body text (AA)' : r >= 3 ? '⚠️ large text only' : '❌ fails'}`; },
        cb(btn: HTMLElement, f: string) { btn.parentNode!.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === btn)); $('#dmCbs').style.filter = f === 'none' ? 'none' : f; },
      };
    }
    return () => { delete w.dm; delete w.loadTheory; };
  }, [meta.id]);
  useEffect(() => watchHighlight(), []); // Obsidian code colours for every code block
  useEffect(() => watchSlideMarks(), []); // the sliding highlight in every navbar
  return <GuideProvider meta={meta} D={data} api={api}><Shell meta={meta} /></GuideProvider>;
}
