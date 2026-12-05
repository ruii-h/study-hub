import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import lessonIds from 'virtual:lesson-ids';
import { COURSES, type CourseMeta } from '../courses/registry';
import Scene from './scenes';
import './hub.css';

const THEME_KEY = 'studyhub_theme';

function readJSON<T>(k: string, d: T): T {
  try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch { return d; }
}

/** Counted against the chapters the course has today, so "read" can never pass the total. */
function progress(c: CourseMeta) {
  const sets = lessonIds[c.id];
  let read = 0, total = 0;
  for (const group of c.readSets ?? [['']]) {
    const counts = group.map((suffix) => {
      const seen = readJSON<Record<string, unknown>>(c.storageKey + 'visited' + suffix, {});
      return { read: sets[suffix].filter((n) => seen[n]).length, total: sets[suffix].length };
    });
    read += Math.max(...counts.map((x) => x.read));
    total += Math.max(...counts.map((x) => x.total));
  }
  return { read, total, pct: total ? Math.round((read / total) * 100) : 0 };
}

function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === 'light' || t === 'dark') return t;
    } catch { /* ignore */ }
    return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* ignore */ }
    return () => { delete document.documentElement.dataset.theme; };
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))] as const;
}

/** The card leans towards the mouse and a light follows it (mouse only: touch never moves it). */
const lean = (e: React.PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--px', `${x * 100}%`); el.style.setProperty('--py', `${y * 100}%`);
  el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`); el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
};
const settle = (e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry'); };

const TITLE = ['Finals', 'are', 'coming.', 'Come', 'ready.'];

export default function Hub() {
  const [theme, toggle] = useTheme();
  useEffect(() => { document.title = `LastLap — ${COURSES.map((c) => c.code).join(' · ')}`; }, []);
  const accent = (c: CourseMeta) => ({ ['--card-accent' as string]: theme === 'dark' ? c.accent[0] : c.accent[1] });
  const all = COURSES.map((c) => ({ c, p: progress(c) }));
  const last = COURSES.find((c) => c.id === localStorage.getItem('studyhub_last'));

  return (
    <MotionConfig reducedMotion="user">
      <div className="hub min-h-dvh bg-bg text-ink font-sans">
        <header className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="text-lg font-bold tracking-tight">Last<span className="text-accent">Lap</span></div>
          <button onClick={toggle} className="ml-auto min-h-11 cursor-pointer rounded-full border border-line bg-surface px-4 text-sm text-ink transition hover:border-accent" aria-label="Switch between light and dark mode">
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </header>

        <main className="mx-auto max-w-7xl px-4 pb-20 pt-3 sm:px-6 sm:pt-6">
          <h1 className="hub-title m-0 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            {TITLE.map((w, i) => (
              <motion.span key={w} className="word" initial={{ opacity: 0, y: 28, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 20, delay: i * 0.07 }}>
                {w === 'ready.' ? <span className="key">{w}</span> : w}
              </motion.span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <p className="mb-0 mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Notes, quizzes and practice papers for every course. Pick one and take the next chapter.
            </p>
            {last && (
              <div className="mt-6" style={accent(last)}>
                <Link to={`/${last.id}`} className="hub-btn">Continue {last.code} <span aria-hidden>→</span></Link>
              </div>
            )}
          </motion.div>

          <ul className="m-0 mt-7 grid list-none gap-5 p-0 sm:grid-cols-2 xl:grid-cols-4">
            {all.map(({ c, p }, i) => (
              <motion.li key={c.id} className="flex min-w-0" style={accent(c)}
                initial={{ opacity: 0, y: 48, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', stiffness: 170, damping: 20, delay: (i % 4) * 0.08 }}>
                <Link to={`/${c.id}`} className="course-card group" onPointerMove={lean} onPointerLeave={settle}>
                  <div className="course-stage"><Scene id={c.id} /></div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="text-3xl font-extrabold tracking-tight text-card-accent">{c.code}</div>
                    <h2 className="m-0 mt-1 text-base font-semibold leading-snug">{c.title}</h2>
                    <p className="mb-0 mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{c.blurb}</p>
                    <div className="mt-auto pt-5">
                      <div className="mb-1.5 text-xs text-muted">{p.read} / {p.total} {(c.unit || 'chapter').toLowerCase()}s read</div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-surface3">
                        <motion.div className="h-full rounded-full bg-card-accent" initial={{ width: 0 }} whileInView={{ width: `${p.pct}%` }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.9, ease: 'easeOut' }} />
                      </div>
                      <div className="course-cta">
                        <span>{p.read === 0 ? 'Start studying' : p.read === p.total ? 'Revise again' : 'Keep going'}</span>
                        <span aria-hidden>→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        </main>
      </div>
    </MotionConfig>
  );
}
