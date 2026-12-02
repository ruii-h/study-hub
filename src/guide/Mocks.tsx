import { AnimatePresence, motion } from 'framer-motion';
import { floatUp } from './motion';
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { SideList } from './Guide';
import { useG } from './state';
import { breakText } from './paragraphs';
import { dedupeHeadings, reveal, runMermaid, stackTables, transposeTables } from './enhance';
import { addAnswerBoxes, paintAll, restoreAnswers, wireMcq } from './mcq';
import SolToggle, { useSolutions } from './SolToggle';

type Item = { i: number; chip: string; title: string };
type Sec = { id: string; title: string; items: Item[] };

const text = (h: string) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;/g, "'").trim();

/** Sections and question cards of one mock exam, read from its HTML (the order matches the DOM order). */
function outline(html: string): Sec[] {
  const secs: Sec[] = []; let i = 0;
  html.split('<div class="t-section').slice(1).forEach((part, k) => {
    const h = /class="t-h2">([\s\S]*?)<\/div>/.exec(part);
    const items: Item[] = [];
    for (const m of part.matchAll(/<span class="cf-tag">([\s\S]*?)<\/span><h4>([\s\S]*?)<\/h4>/g)) items.push({ i: i++, chip: text(m[1]).replace(/^MOCK \d+ · /, ''), title: text(m[2]) });
    secs.push({ id: 'msec' + k, title: h ? text(h[1].replace(/<span class="t-num">.*?<\/span>/, '')) : '', items });
  });
  return secs;
}

/** Side list for the Mock Exams tab: the three mocks, and inside the chosen one its sections and questions. */
export function MockNav() {
  const g = useG();
  const { D, mockSel } = g;
  const mocks = D.mocks || [];
  let last: string | undefined;
  return (<>
    {!mocks.some((m) => m.grp) && <div className="theory-nav-header">Exam practice</div>}
    {mocks.map((m, i) => {
      const on = m.n === mockSel;
      /* a course can group its mocks under sub-headers (BPAS: 2018 sample exam, past quizzes, predicted questions) */
      const head = m.grp && m.grp !== last ? <div className="theory-nav-header">{m.grp}</div> : null; last = m.grp ?? last;
      return (<Fragment key={m.n}>{head}<button className={`theory-item ${on ? 'active' : ''}`} aria-current={on ? 'true' : undefined} onClick={() => g.setMockSel(m.n)}>
        <span className="theory-item-icon" aria-hidden="true">{m.ico || (i < 3 ? '🎯' : i < 6 ? '📝' : '🏁')}</span><span className="tn">{m.grp ? '' : i + 1}</span><span className="tt">{m.title}</span><span className="tq sc mid">{m.count}</span>
      </button></Fragment>);
    })}
  </>);
}

export default function Mocks() {
  const g = useG();
  const { D, mockSel, ST } = g;
  const mocks = D.mocks || [];
  const idx = Math.max(0, mocks.findIndex((t) => t.n === mockSel));
  const mock = mocks[idx];
  const pv = mocks[idx - 1], nx = mocks[idx + 1];
  const body = useRef<HTMLDivElement>(null), scroller = useRef<HTMLDivElement>(null);
  // same object between renders, so saving an answer never rewrites the page
  const markup = useMemo(() => ({ __html: breakText(mock.html) }), [mock]);
  const outl = useMemo(() => outline(mock.html), [mock]);
  const [active, setActive] = useState('');
  useSolutions(body, mock.n);
  const sol = !!ST.tsol; const solRef = useRef(sol); solRef.current = sol;
  useLayoutEffect(() => { const b = body.current; if (!b) return; addAnswerBoxes(b); return wireMcq(b, () => solRef.current, (i, a) => g.patch('MA', (o) => ({ ...o, [mock.n]: { ...o[mock.n], [i]: a } }))); }, [mock.n]); // eslint-disable-line
  const saved = g.MA[mock.n];
  useLayoutEffect(() => { const b = body.current; if (!b) return; restoreAnswers(b, saved); paintAll(b, sol); }, [sol, mock.n, saved]);
  const dir = useRef(0); const prev = useRef(mock.n);
  if (prev.current !== mock.n) { dir.current = mocks.findIndex((m) => m.n === mock.n) > mocks.findIndex((m) => m.n === prev.current) ? 1 : -1; prev.current = mock.n; }
  const theme: string = ST.theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  useLayoutEffect(() => {
    const b = body.current, sc = scroller.current; if (!b || !sc) return;
    sc.scrollTop = 0;
    dedupeHeadings(b); transposeTables(b); stackTables(b);
    const stop = reveal(b, sc);
    const secEls = [...b.querySelectorAll<HTMLElement>('.t-section')]; secEls.forEach((s, k) => { s.id = 'msec' + k; });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { root: sc, rootMargin: '-10% 0px -75% 0px' });
    secEls.forEach((s) => io.observe(s)); setActive('');
    return () => { stop(); io.disconnect(); };
  }, [mock.n]); // eslint-disable-line
  useEffect(() => { if (body.current && g.api?.loadMermaid) runMermaid(body.current, () => g.api!.loadMermaid(), theme); }, [mock.n, theme]); // eslint-disable-line
  useEffect(() => { (scroller.current?.querySelector('h1') as HTMLElement | null)?.focus({ preventScroll: true }); }, [mock.n]);

  const pts = 'Exam practice';
  return (
    <>
      <div className="theory-nav" id="nav" tabIndex={0} aria-label="Mock exam list"><SideList /></div>
      <div ref={scroller} id="theory-content" className="theory-content" tabIndex={0} aria-label="Mock exam content">
        <div key={mock.n}>
          <SolToggle /><div className="t-hero"><div className="t-tag">{pts} · {idx + 1} of {mocks.length}</div><h1 className="t-h1" tabIndex={-1}>{(mock as any).title || `Mock exam ${mock.n}`}</h1>
            <div className="t-subtitle">{mock.sub || 'Try each question under exam conditions first, then open the answer. Every answer carries its reasoning, so use it to find out why a wrong option is wrong.'}</div>
            <div className="meta">{(mock as any).meta || `🎯 ${mock.count} questions · chips show the question number and its marks`}</div></div>
          {outl.length > 1 && (
            <nav className="toc" aria-label="Sections in this mock exam"><div className="tocs">{outl.map((s) => <a key={s.id} href={'#' + s.id} className={active === s.id ? 'on' : ''} onClick={(e) => { e.preventDefault(); const c = document.getElementById('theory-content'), t = document.getElementById(s.id); if (c && t) { t.classList.add('in'); c.scrollTo({ top: t.offsetTop - 70, behavior: 'smooth' }); } }}>{s.title}</a>)}</div></nav>)}
          <div ref={body} dangerouslySetInnerHTML={markup} />
          <div className="t-nav-footer">
            {pv ? <button className="t-nav-btn" onClick={() => g.setMockSel(pv.n)}><small>Previous</small>← {(pv as any).title}</button> : <div />}
            {nx ? <button className="t-nav-btn next" onClick={() => g.setMockSel(nx.n)}><small>Next</small>{(nx as any).title} →</button> : <div />}
          </div>
        </div>
        <AnimatePresence>
          {g.back && (
            <motion.div className="backbar" key="bb" {...floatUp}>
              <button className="bb-go" onClick={g.goBack}>↩ {g.back.label}</button>
              <button className="bb-x" title="Dismiss" aria-label="Dismiss" onClick={() => g.setBack(null)}>×</button>
            </motion.div>)}
        </AnimatePresence>
      </div>
    </>
  );
}
