import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { SideList } from './Guide';
import { useG } from './state';
import { breakText } from './paragraphs';
import { dedupeHeadings, reveal, runMermaid, stackTables, transposeTables } from './enhance';
import SolToggle, { useSolutions } from './SolToggle';
import { SideColumn, SideGroup, SideItem } from '../ui/SideNav';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Item = { i: number; chip: string; title: string };
type Sec = { id: string; title: string; items: Item[] };

const text = (h: string) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;/g, "'").trim();

/** Sections and exercise cards of one chapter's tutorial page, read from its HTML (the order matches the DOM order). */
function outline(html: string): Sec[] {
  const secs: Sec[] = []; let i = 0;
  html.split('<div class="t-section').slice(1).forEach((part, k) => {
    const h = /class="t-h2">([\s\S]*?)<\/div>/.exec(part);
    const items: Item[] = [];
    for (const m of part.matchAll(/<span class="cf-tag">([\s\S]*?)<\/span><h4>([\s\S]*?)<\/h4>/g)) items.push({ i: i++, chip: text(m[1]), title: text(m[2]) });
    secs.push({ id: 'tsec' + k, title: h ? text(h[1]) : '', items });
  });
  return secs;
}

/** Side list for the Tutorials tab: the chapter being studied, then the exercises inside it. */
export function TutNav() {
  const g = useG();
  const { D, tutSel } = g;
  const tuts = D.tuts || [];
  const L = (n: number) => D.lessons.find((l) => l.n === n)!;
  return (<>
    {D.groups.map((gr, gi) => {
      const ns = gr.ns.filter((n) => tuts.some((t) => t.n === n)); if (!ns.length) return null;
      return (<SideGroup key={gi} title={gr.t}>
        {ns.map((n) => {
          const l = L(n), t = tuts.find((x) => x.n === n)!, on = n === tutSel;
          return <SideItem key={n} ico={l.icon} num={l.dn ?? n} title={l.title} on={on} onClick={() => g.setTutSel(n)} badge={<span className="tq sc mid">{t.count}</span>} />;
        })}
      </SideGroup>);
    })}
  </>);
}

/** Button-style titles: capital first letter of each word, no leading emoji. */
const capWords = (t: string) => t.replace(/(^|[\s-])([a-z])(?![)\]])/g, (_, a, b) => a + b.toUpperCase());
const titleCase = (t: string) => capWords(t.replace(/^[^A-Za-z0-9]+/, ''));

export default function Tutorials() {
  const g = useG();
  const { D, tutSel, ST } = g;
  const tuts = D.tuts || [];
  const idx = Math.max(0, tuts.findIndex((t) => t.n === tutSel));
  const tut = tuts[idx];
  const lesson = D.lessons.find((l) => l.n === tut.n)!;
  const pv = tuts[idx - 1], nx = tuts[idx + 1];
  const body = useRef<HTMLDivElement>(null), scroller = useRef<HTMLDivElement>(null);
  const markup = useMemo(() => ({ __html: breakText(tut.html) }), [tut]);
  const outl = useMemo(() => outline(tut.html), [tut]);
  const [active, setActive] = useState('');
  useSolutions(body, tut.n);
  const theme: string = ST.theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  useEffect(() => { if (body.current && g.api?.loadMermaid) runMermaid(body.current, () => g.api!.loadMermaid(), theme); }, [tut.n, theme]); // eslint-disable-line
  const name = D.tutName?.toLowerCase();
  const dir = useRef(0); const prev = useRef(tut.n);
  if (prev.current !== tut.n) { dir.current = tut.n > prev.current ? 1 : -1; prev.current = tut.n; }

  useLayoutEffect(() => {
    const b = body.current, sc = scroller.current; if (!b || !sc) return;
    sc.scrollTop = 0;
    dedupeHeadings(b);
    b.querySelectorAll('.t-h2').forEach((h) => h.childNodes.forEach((n) => { if (n.nodeType === 3) n.textContent = capWords(n.textContent!.replace(/^[^A-Za-z0-9]+(?=[A-Za-z])/, '')); }));
    transposeTables(b); stackTables(b); g.wiki.autolink(sc, tut.n);
    const stop = reveal(b, sc);
    const secEls = [...b.querySelectorAll<HTMLElement>('.t-section')]; secEls.forEach((s, k) => { s.id = 'tsec' + k; });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { root: sc, rootMargin: '-10% 0px -75% 0px' });
    secEls.forEach((s) => io.observe(s)); setActive('');
    return () => { stop(); io.disconnect(); };
  }, [tut.n]); // eslint-disable-line
  useEffect(() => { (scroller.current?.querySelector('h1') as HTMLElement | null)?.focus({ preventScroll: true }); }, [tut.n]);

  return (
    <>
      <SideColumn label="Tutorial list"><SideList /></SideColumn>
      <div ref={scroller} id="theory-content" className="theory-content" tabIndex={0} aria-label="Tutorial content">
        <div key={tut.n}>
          <SolToggle /><div className="t-hero"><div className={`t-tag ${lesson.tag}`}>{name ? 'Set' : 'Tutorial'} {idx + 1} of {tuts.length}</div><h1 className="t-h1" tabIndex={-1}>{lesson.title}: {name ?? 'tutorials & exercises'}</h1>
            <div className="t-subtitle">Attempt each question first, then open the answer.{name ? '' : ' The full working shows which part of the theory gives each step.'}</div>
            <div className="meta">✏️ {tut.count} {name ? 'questions' : 'exercises · chips show where each one comes from'}</div></div>
          <div className="row tut-actions"><button className="btn ghost" onClick={() => g.openChapter(tut.n, { back: { tab: 'tut', sel: tut.n, y: 0, label: name ? 'Back to the exercises' : 'Back to the tutorial', up: null } })}>Revise Chapter {lesson.dn ?? tut.n} First</button>
            {(D.hard[tut.n]?.length || D.quiz[tut.n]?.length) ? <button className="btn ghost" onClick={() => g.goQuiz(tut.n)}>Chapter {tut.n} Quiz</button> : null}</div>
          {outl.length > 1 && (
            <nav className="toc" aria-label="Sections in this tutorial"><div className="tocs">{outl.map((s) => <a key={s.id} href={'#' + s.id} className={active === s.id ? 'on' : ''} onClick={(e) => { e.preventDefault(); const c = document.getElementById('theory-content'), t = document.getElementById(s.id); if (c && t) { t.classList.add('in'); c.scrollTo({ top: t.offsetTop - 70, behavior: 'smooth' }); } }}>{titleCase(s.title)}</a>)}</div></nav>)}
          <div ref={body} dangerouslySetInnerHTML={markup} />
          <div className="t-nav-footer">
            {pv ? <button className="t-nav-btn" onClick={() => g.setTutSel(pv.n)}><small>Previous</small>← {D.lessons.find((l) => l.n === pv.n)?.title}</button> : <div />}
            {nx ? <button className="t-nav-btn next" onClick={() => g.setTutSel(nx.n)}><small>{name ? 'Next set' : 'Next tutorial'}</small>{D.lessons.find((l) => l.n === nx.n)?.title} →</button> : <div />}
          </div>
        </div>
      </div>
    </>
  );
}
