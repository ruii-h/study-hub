import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import type { CourseMeta } from '../courses/registry';
import Logo from './Logo';
import { APP_NAME } from './brand';
import { systemTheme } from './store';
import '../hub/hub.css';

/** Shown when a course's files could not be fetched. Looks like the landing page and offers a retry or the way back. */
export default function LoadError({ meta }: { meta: CourseMeta }) {
  const theme = (() => { try { const t = localStorage.getItem('studyhub_theme'); if (t === 'light' || t === 'dark') return t; } catch { /* ignore */ } return systemTheme(); })();
  useEffect(() => { document.documentElement.dataset.theme = theme; return () => { delete document.documentElement.dataset.theme; }; }, [theme]);
  const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
  const accent = theme === 'dark' ? meta.accent[0] : meta.accent[1];
  return (
    <MotionConfig reducedMotion="user">
      <div className="hub min-h-dvh bg-bg font-sans text-ink" style={{ ['--card-accent' as string]: accent }}>
        <header className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-ink no-underline"><Logo />{APP_NAME}</Link>
        </header>
        <main className="mx-auto grid max-w-2xl justify-items-center px-5 pb-16 pt-8 text-center sm:pt-16" role="alert">
          <motion.div initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 170, damping: 20 }}>
            <svg className="lost-art" viewBox="0 0 280 160" fill="none" aria-hidden="true">
              <rect x="6" y="8" width="148" height="144" rx="22" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
              <circle cx="80" cy="80" r="46" fill="color-mix(in srgb, var(--card-accent) 12%, var(--surface))" stroke="var(--card-accent)" strokeWidth="3" />
              <g className="dial" stroke="var(--card-accent)" strokeWidth="4" strokeLinecap="round">
                <path d="M80 44v12M80 104v12M44 80h12M104 80h12" />
              </g>
              <circle cx="80" cy="80" r="14" fill="var(--card-accent)" />
              <circle cx="80" cy="80" r="5" fill="var(--bg)" />
              <path d="M154 80h26" stroke="var(--border)" strokeWidth="3" strokeLinecap="round" />
              <path className="gap" d="M188 72l8 8-8 8M206 72l-8 8 8 8" stroke="var(--card-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M214 80h14" stroke="var(--border)" strokeWidth="3" strokeLinecap="round" />
              <rect x="228" y="64" width="40" height="32" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
              <path d="M240 76h16M240 84h10" stroke="var(--muted)" strokeWidth="2.5" strokeLinecap="round" opacity=".6" />
            </svg>
          </motion.div>
          <motion.h1 className="m-0 mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            Could not open <span className="relative whitespace-nowrap text-card-accent">{meta.short}</span>
          </motion.h1>
          <motion.p className="mb-0 mt-3 max-w-2xl text-base leading-relaxed text-muted" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {offline ? 'You are offline. Reconnect to the internet and try again.' : 'The course files did not download. Check your connection, then try again.'}
            <br />Your progress is saved on this device and is not lost.
          </motion.p>
          <motion.div className="mt-7 flex flex-wrap justify-center gap-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <button onClick={() => location.reload()} className="min-h-11 cursor-pointer rounded-full border-0 bg-card-accent px-6 text-sm font-bold text-bg transition active:scale-95">Try again</button>
            <Link to="/" className="inline-grid min-h-11 place-items-center rounded-full border border-line bg-surface px-6 text-sm font-semibold text-ink no-underline transition hover:border-card-accent">All courses</Link>
          </motion.div>
        </main>
      </div>
    </MotionConfig>
  );
}
