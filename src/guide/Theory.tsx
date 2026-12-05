import { SideColumn } from '../ui/SideNav';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, animate, motion } from 'framer-motion';
import { SideList } from './Guide';
import { ChapterLoader } from './Loader';
import { highlightChunked } from '../course/highlight';
import { useG } from './state';
import { breakText } from './paragraphs';
import { dedupeHeadings, balanceUnits, tagLeads, transposeTables, reveal, runMermaid, snakeChains, stackTables, treeChains } from './enhance';
import { chapterSlide, ease, flipTiming, floatUp } from './motion';

const FOCUS_STOP = new Set('the and for with that this these those from not are was were which what how why when where than then into out has have had its their there about each only also does being between should would could will can all any one two use used using more most other such like they them you your our but'.split(' '));
const focusTok = (s: string) => new Set((s.toLowerCase().match(/[a-z0-9][a-z0-9'-]{2,}/g) || []).filter((w) => !FOCUS_STOP.has(w)));

const BLOCKS = 'p,li,tr,dd,pre,.fcard,.t-callout,.teach>div';
/** The block of section t that best answers q: the first one containing a short query verbatim, else the best word overlap. */
function pickBlock(t: HTMLElement, q?: string): HTMLElement | null {
  const want = q ? focusTok(q) : null;
  const lit = q && q.trim().length >= 2 && q.trim().length <= 60 ? q.trim().toLowerCase().replace(/\s+/g, ' ') : '';
  if (!lit && (!want || want.size < 2)) return null;
  const blocks = [...t.querySelectorAll<HTMLElement>(BLOCKS)].filter((el) => !(el.closest('.mermaid,.toc,.fcards') && !el.matches('.fcard')) && (el.matches('tr') || !el.querySelector('p,li,tr'))); // innermost blocks only
  if (lit) { const f = blocks.find((el) => (el.textContent || '').toLowerCase().replace(/\s+/g, ' ').includes(lit)); if (f) return f; }
  if (!want || want.size < 2) return null;
  let best: HTMLElement | null = null, bs = 0;
  blocks.forEach((el) => {
    const words = focusTok(el.textContent || ''); if (words.size < 3) return;
    let hit = 0; want.forEach((w) => { if (words.has(w)) hit++; });
    const sc = hit >= 2 ? hit / Math.sqrt(words.size + 6) : 0;
    if (sc > bs) { bs = sc; best = el; }
  });
  return best;
}

/**
 * Scrolls to a section and then to the paragraph, list item, table row or card inside it that best matches q, so a jump lands on the exact information.
 * Diagrams, images and fonts above the target finish loading after the jump and push it down, so the position is re-checked a few times
 * (until the reader scrolls themselves) and corrected without animation.
 */
export function scrollToId(id: string, instant = false, q?: string) {
  const c = document.getElementById('theory-content'), t = document.getElementById(id) || document.querySelector<HTMLElement>(`#theory-content [data-sid="${id}"]`);
  if (!c || !t) return;
  t.classList.add('in');
  const el = pickBlock(t, q);
  // where the page should be scrolled to, measured fresh every time (a found paragraph is centred below the sticky contents bar; a section alone goes to the top)
  const goal = () => {
    const toc = c.querySelector<HTMLElement>('.toc'), th = toc ? toc.offsetHeight : 0, cr = c.getBoundingClientRect().top;
    const at = (n: HTMLElement) => n.getBoundingClientRect().top - cr + c.scrollTop;
    return Math.max(0, el ? at(el) - th - Math.max(24, (c.clientHeight - th - el.offsetHeight) / 2) : at(t) - th - 32);
  };
  if (el) { el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); } else { t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash'); }
  let moved = false; const stop = () => { moved = true; };
  (['wheel', 'touchstart', 'keydown', 'pointerdown'] as const).forEach((ev) => c.addEventListener(ev, stop, { once: true, passive: true }));
  // our own glide instead of native smooth scrolling: it follows the target while diagrams/images above it finish loading, and keeps tracking it for a few seconds
  const from0 = c.scrollTop, d0 = goal() - from0;
  const start = d0 > 1600 ? goal() - 900 : from0; // far jumps first skip close to the target, then glide the last stretch
  if (start !== from0) c.scrollTop = start;
  const dur = instant ? 0 : Math.min(800, 350 + Math.min(Math.abs(goal() - start), 1600) * 0.28), t0 = performance.now(), end = t0 + dur + 3000;
  const step = (now: number) => {
    if (moved || !t.isConnected) return;
    const k = dur ? Math.min(1, (now - t0) / dur) : 1, g = goal();
    const y = k < 1 ? start + (g - start) * (1 - Math.pow(1 - k, 3)) : g;
    if (Math.abs(c.scrollTop - y) >= 1) c.scrollTop = y;
    if (now < end) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Cross-link hover cards and click-to-jump with a "back" step, for every `a.wl` link in the guide. */
export function WikiLayer() {
  const g = useG();
  const ref = useRef(g); ref.current = g;
  useEffect(() => {
    const hover = matchMedia('(hover:hover)');
    const over = (e: MouseEvent) => { const t = e.target as HTMLElement; const a = t.closest?.('a.wl') as HTMLElement | null; if (!hover.matches) return; if (a) ref.current.wiki.wlShow(a); else if (!t.closest?.('.wl-tip')) ref.current.wiki.wlHide(); };
    const fin = (e: FocusEvent) => { const a = (e.target as HTMLElement).closest?.('a.wl') as HTMLElement | null; if (a && hover.matches) ref.current.wiki.wlShow(a); };
    const fout = (e: FocusEvent) => { if ((e.target as HTMLElement).closest?.('a.wl')) ref.current.wiki.wlHide(); };
    const hide = () => ref.current.wiki.wlHide();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') hide(); };
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a.wl, a.ml') as HTMLElement | null; if (!a) return;
      e.preventDefault(); hide();
      const G = ref.current; const c = document.getElementById('theory-content');
      const l = G.D.lessons.find((x) => x.n === G.cur);
      const back = G.tab === 'tut' ? { tab: 'tut', sel: G.tutSel, y: c?.scrollTop || 0, label: 'Back to the tutorial', up: null }
        : !(G.tab === 'theory' || G.D.tabs?.some((x) => x.key === G.tab && x.ns))
        ? { tab: G.tab, sel: G.cur, y: 0, label: 'Back to the ' + (G.tab === 'cheat' ? 'definitions' : G.tab === 'mock' ? 'exam practice' : 'flashcards'), up: null }
        : { tab: 'theory', sel: G.cur, y: c?.scrollTop || 0, label: 'Back to ' + (l ? G.wiki.wlChap(l) : 'the previous page'), up: G.back };
      if (a.classList.contains('ml')) { G.setTab('mock'); G.setMockSel(+a.dataset.mock!); setTimeout(() => G.setBack(back), 0); return; } // a lab-test file tag opens that paper in Exam Practice
      const n = +a.dataset.n!, id = a.dataset.id || '';
      if (n === G.cur && G.tab === G.tabOf(n)) { G.setBack(back); if (id) scrollToId(id, false, a.textContent || ''); else c?.scrollTo({ top: 0, behavior: 'smooth' }); }
      else G.openChapter(n, { back, sec: id || undefined, q: a.textContent || '' });
    };
    document.addEventListener('mouseover', over); document.addEventListener('focusin', fin); document.addEventListener('focusout', fout);
    document.addEventListener('scroll', hide, true); document.addEventListener('keydown', key); document.addEventListener('click', click);
    return () => { document.removeEventListener('mouseover', over); document.removeEventListener('focusin', fin); document.removeEventListener('focusout', fout); document.removeEventListener('scroll', hide, true); document.removeEventListener('keydown', key); document.removeEventListener('click', click); ref.current.wiki.wlHide(); };
  }, []);
  return null;
}

export default function Theory() {
  const g = useG();
  const { D, ST, meta } = g;
  // each tab gets its own Theory; the one fading out keeps showing its chapter (swapping it mid-exit left it stuck)
  const home = useRef(g.tab), kept = useRef(g.cur);
  if (g.tab === home.current) kept.current = g.cur;
  const cur = kept.current;
  useEffect(() => {
    const jump = (e: Event) => { const d = (e as CustomEvent).detail; if (g.tab === home.current) scrollToId(d.sec, false, d.q); };
    window.addEventListener('jump-here', jump); return () => window.removeEventListener('jump-here', jump);
  });
  const lesson = D.lessons.find((l) => l.n === cur)!;
  const scope = useMemo(() => D.lessons.filter((l) => g.tabOf(l.n) === g.tabOf(cur)), [D, cur]); // eslint-disable-line
  const i = scope.findIndex((l) => l.n === cur), pv = scope[i - 1], nx = scope[i + 1];
  const body = useRef<HTMLDivElement>(null), scroller = useRef<HTMLDivElement>(null), rp = useRef<HTMLElement>(null);
  const [toc, setToc] = useState<{ id: string; num: string; t: string }[]>([]);
  const [active, setActive] = useState('');
  const pend = useRef<{ sec: string; q?: string } | null>(null); // a jump waits until the chapter has finished loading, so its animation is not spent on a half-built page
  const dirRef = useRef(0); const prev = useRef(cur);
  if (prev.current !== cur) { dirRef.current = cur > prev.current ? 1 : -1; prev.current = cur; }
  const theme = ST.theme;
  const nq = (D.hard[cur]?.length || 0) + (D.fill?.[cur]?.length || 0) + ((D as any).mixed ? D.quiz[cur]?.length || 0 : 0);
  const mins = useMemo(() => Math.max(1, Math.round(lesson.html.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200)), [lesson]);
  const htmlStr = useMemo(() => breakText(lesson.html.replace(/ onclick="this\.classList\.toggle\('flip'\)"/g, '')), [lesson]);

  // very large chapters are laid out one frame later so a loading state can paint first
  const heavy = lesson.html.length > 15000;
  const [doneFor, setDoneFor] = useState(0);
  const [shownFor, setShownFor] = useState(0);
  const ready = !heavy || doneFor === cur;
  // same object between renders, so React never rewrites the page and undoes the DOM tidy-ups
  const markup = useMemo(() => ({ __html: ready ? htmlStr : '' }), [ready, htmlStr]);
  const finished = !heavy || shownFor === cur; // true once everything is in: html, enhancements, code colours, fonts, images
  useEffect(() => { if (ready) return; let a = requestAnimationFrame(() => { a = requestAnimationFrame(() => setDoneFor(cur)); }); return () => cancelAnimationFrame(a); }, [cur, ready]);

  useEffect(() => {
    if (!heavy || !ready || finished) return;
    let off = false;
    (async () => {
      const b = body.current; if (!b) return;
      await highlightChunked(b);
      await runMermaid(b, () => g.api!.loadMermaid(), theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
      await Promise.all([document.fonts?.ready, ...[...b.querySelectorAll('img')].map((im) => (im.complete ? null : im.decode().catch(() => null)))]);
      await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
      if (!off) setShownFor(cur);
    })();
    return () => { off = true; };
  }, [cur, ready, finished, heavy]); // eslint-disable-line

  useLayoutEffect(() => {
    const b = body.current, sc = scroller.current; if (!b || !sc || !ready) return;
    // a jump into another tab re-renders the outgoing view first: leave the jump for the incoming one
    let p: typeof g.pendingScroll.current = null;
    if (g.tab === home.current) { p = g.pendingScroll.current; g.pendingScroll.current = null; }
    sc.scrollTop = 0;
    tagLeads(b); dedupeHeadings(b); transposeTables(b); stackTables(b); snakeChains(b); treeChains(b); g.wiki.autolink(sc, cur); balanceUnits(b); g.wiki.fillRows(sc);
    const stop = reveal(b, sc);
    const list = [...b.querySelectorAll<HTMLElement>('.t-section[id]')].map((s) => { const n = s.querySelector('.t-num'); const t = s.querySelector('.t-h2')!.textContent!.replace(n ? n.textContent! : '', '').trim(); return { id: s.id, num: n ? n.textContent! : '', t }; });
    setToc(list.length >= 2 ? list : []); setActive('');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { root: sc, rootMargin: '-10% 0px -75% 0px' });
    if (list.length >= 2) b.querySelectorAll('.t-section[id]').forEach((s) => io.observe(s));
    g.api?.mountDemos?.([...b.querySelectorAll('.demo-slot')]);
    g.api?.mountViz?.(b, lesson.title);
    if (p?.sec) pend.current = { sec: p.sec, q: p.q }; else if (p?.y) setTimeout(() => { sc.scrollTop = p.y!; }, 30);
    else if (ST.yn === cur && ST.y > 50) setTimeout(() => { sc.scrollTop = ST.y; }, 350);
    (window as any).loadTheory = (n: number) => {
      const c = document.getElementById('theory-content');
      g.openChapter(n, { back: { tab: g.tab, sel: cur, y: c?.scrollTop || 0, label: 'Back to ' + g.wiki.wlChap(lesson), up: g.back } });
    };
    return () => { stop(); io.disconnect(); g.api?.disposeDemos?.(); g.api?.disposeViz?.(); };
  }, [cur, ready]); // eslint-disable-line
  useEffect(() => { if (!ready || !finished || !pend.current) return; const h = setTimeout(() => { const p = pend.current; pend.current = null; if (p) scrollToId(p.sec, false, p.q); }, 200); return () => clearTimeout(h); }, [cur, ready, finished]);
  useEffect(() => { if (heavy && !finished) return; if (body.current) runMermaid(body.current, () => g.api!.loadMermaid(), theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')); }, [cur, theme, ready, finished]); // eslint-disable-line
  // cards that would leave an empty grid cell stretch to fill the row (re-run on every size change, like bootstrap's col-*)
  useEffect(() => {
    const sc = scroller.current, b = body.current; if (!sc || !b || !ready) return;
    let t = 0; const run = () => { clearTimeout(t); t = window.setTimeout(() => { balanceUnits(b); g.wiki.fillRows(sc); }, 100); };
    const ro = new ResizeObserver(run); ro.observe(sc); ro.observe(b); document.fonts?.ready.then(run); run();
    return () => { ro.disconnect(); clearTimeout(t); };
  }, [cur, ready]); // eslint-disable-line
  useEffect(() => { const h = scroller.current?.querySelector('h1') as HTMLElement | null; h?.focus({ preventScroll: true }); }, [cur]);

  const tmr = useRef(0);
  const onScroll = () => {
    const sc = scroller.current!; const p = sc.scrollTop / Math.max(1, sc.scrollHeight - sc.clientHeight);
    if (rp.current) rp.current.style.width = p * 100 + '%';
    clearTimeout(tmr.current); tmr.current = window.setTimeout(() => g.patch('ST', (o) => ({ ...o, y: Math.round(sc.scrollTop), yn: cur })), 400);
  };
  // flashcards inside the lesson: flip with a spring-free tween, one flip per click
  const onBodyClick = (e: React.MouseEvent) => {
    const fc = (e.target as HTMLElement).closest<HTMLElement>('.fcard'); if (!fc) return;
    const fi = fc.querySelector<HTMLElement>('.fi'); if (!fi || fc.dataset.busy) return;
    const to = fc.dataset.flip === '1' ? 0 : 180; fc.dataset.busy = '1';
    animate(fi, { rotateY: to }, { duration: flipTiming.lesson, ease }).then(() => { fc.dataset.flip = to ? '1' : '0'; delete fc.dataset.busy; });
  };

  return (
    <>
      <SideColumn label="Chapter list"><SideList /></SideColumn>
      <div ref={scroller} id="theory-content" className="theory-content" tabIndex={0} aria-label="Chapter content" onScroll={onScroll}>
        <motion.div key={cur} {...chapterSlide(dirRef.current)}>
          <div className="t-hero"><div className={`t-tag ${lesson.tag}`}>{meta.unit ? (lesson.dn ? `${meta.unit} ${lesson.dn} of ${D.lessons.filter((x) => x.dn).length}` : 'Course review') : `Chapter ${lesson.dn ?? cur} of ${scope.length}`}</div><h1 className="t-h1" tabIndex={-1}>{lesson.title}</h1><div className="t-subtitle" dangerouslySetInnerHTML={{ __html: lesson.goal }} /><div className="meta">⏱ about {mins} min read{nq > 0 ? ` · ${nq} exam-style questions at the end` : ''}</div></div>
          {toc.length > 0 && (
            <nav className="toc" aria-label={`Sections in this ${(meta.unit || 'chapter').toLowerCase()}`}>
              {(lesson.pick && toc.length > 4) ? (() => { const ix = Math.max(0, toc.findIndex((s) => s.id === active)); const go = (k: number) => { const s = toc[Math.min(toc.length - 1, Math.max(0, k))]; if (s) scrollToId(s.id); }; return (
                <div className="tocsel">
                  <button type="button" className="tocstep" aria-label="Previous" disabled={ix <= 0} onClick={() => go(ix - 1)}>‹</button>
                  <select aria-label={`Jump to a section (${toc.length})`} value={toc[ix].id} onChange={(e) => scrollToId(e.target.value)}>{toc.map((s) => <option key={s.id} value={s.id}>{s.num ? s.num + ' ' : ''}{s.t.replace(/<[^>]+>/g, '')}</option>)}</select>
                  <button type="button" className="tocstep" aria-label="Next" disabled={ix >= toc.length - 1} onClick={() => go(ix + 1)}>›</button>
                  <span className="toccount">{ix + 1} / {toc.length}</span>
                </div>); })() : <div className="tocs">{toc.map((s) => <a key={s.id} href={'#' + s.id} className={active === s.id ? 'on' : ''} aria-current={active === s.id ? 'true' : undefined} title={s.t} onClick={(e) => { e.preventDefault(); scrollToId(s.id); }}>{s.num ? s.num + ' ' : ''}{s.t}</a>)}</div>}
              <i className="rp" ref={rp} />
            </nav>)}
          {!finished && <ChapterLoader />}
          <div ref={body} className={finished ? '' : 'defer-hl'} onClick={onBodyClick} dangerouslySetInnerHTML={markup} />
          {meta.tabs.includes('Practice') && (D.hard[cur]?.length || D.quiz[cur]?.length) ? <div className="endrow"><div className="endmsg">You have reached the end of {meta.unit ? (lesson.dn ? `${meta.unit} ${lesson.dn}` : 'the course review') : `Chapter ${lesson.dn ?? cur}`}. <b>Next step:</b> test yourself while it is fresh.</div><div className="row"><button className="btn" onClick={() => g.goQuiz(cur)}>Take the {meta.unit ? (lesson.dn ? `${meta.unit} ${lesson.dn}` : 'Review') : `Chapter ${cur}`} Quiz</button>{D.tuts?.some((t) => t.n === cur) ? <button className="btn ghost" onClick={() => g.openTut(cur)}>Tutorials &amp; Exercises</button> : null}</div></div> : null}
          {!(meta.tabs.includes('Practice') && (D.hard[cur]?.length || D.quiz[cur]?.length)) && D.tuts?.some((t) => t.n === cur) ? <div className="endrow"><div className="endmsg">Ready to apply it? Work through the tutorial and in-class exercises for this chapter.</div><button className="btn" onClick={() => g.openTut(cur)}>Tutorials &amp; Exercises</button></div> : null}
          <div className="t-nav-footer">
            {pv ? <button className="t-nav-btn" onClick={() => g.openChapter(pv.n)}><small>Previous</small>← {pv.title}</button> : <div />}
            {nx ? <button className="t-nav-btn next" onClick={() => g.openChapter(nx.n)}><small>Next {(meta.unit || 'chapter').toLowerCase()}</small>{nx.title} →</button> : meta.tabs.includes('Practice') && g.tabOf(cur) === 'theory' ? <button className="t-nav-btn next" onClick={() => g.setTab('practice')}><small>You finished the course notes</small>Go to the practice questions →</button> : <div />}
          </div>
        </motion.div>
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
  void meta;
}
