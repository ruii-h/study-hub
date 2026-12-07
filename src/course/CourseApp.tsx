import { useEffect, useLayoutEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { byId, loaders } from '../courses/registry';
import Guide from '../guide/Guide';
import LoadError from '../ui/LoadError';
import { APP_NAME } from '../ui/brand';
import baseCss from './guide-base.css?inline';
import defaultCss from './guide-default.css?inline';
import extraCss from './course-extra.css?inline';

type Loaded = Awaited<ReturnType<(typeof loaders)['algo']>>;

/** Hosts one study guide: loads its data + CSS lazily, injects the CSS while the route is open, and renders the React guide. */
export default function CourseApp() {
  const { courseId } = useParams();
  const meta = byId(courseId);
  const [mod, setMod] = useState<{ id: string; m: Loaded } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!meta) return;
    let off = false;
    setFailed(false);
    loaders[meta.id]().then((m) => { if (!off) setMod({ id: meta.id, m }); }).catch(() => { if (!off) setFailed(true); });
    return () => { off = true; };
  }, [meta]);

  const ready = meta && mod && mod.id === meta.id ? mod.m : null;

  const [, redraw] = useState(0);
  useEffect(() => ready?.subscribe?.(() => redraw((n) => n + 1)), [ready]);

  useLayoutEffect(() => {
    if (!meta || !ready) return;
    document.querySelectorAll('style[data-course]').forEach((e) => e.remove()); // never let two guides' CSS coexist
    const style = document.createElement('style');
    style.dataset.course = meta.id;
    // legacy CSS lives in a low-priority layer so Tailwind utilities used inside the guide (e.g. the ALGO demos) can win
    style.textContent = '@layer legacy {\n' + baseCss + '\n' + (meta.id === 'bpas' ? '' : defaultCss) + '\n' + ready.css + '\n}\n' + extraCss;
    document.head.appendChild(style);
    document.documentElement.dataset.course = meta.id;
    const prevTitle = document.title;
    document.title = APP_NAME;
    return () => {
      style.remove();
      delete document.documentElement.dataset.course;
      document.documentElement.style.removeProperty('--app-h');
      document.title = prevTitle;
    };
  }, [meta, ready]);

  if (!meta) return <Navigate to="/" replace />;
  if (failed) return <LoadError meta={meta} />;
  if (!ready) {
    return (
      <div className="flex min-h-dvh flex-col bg-bg" role="status" aria-live="polite" aria-label={`Loading ${meta.short}`}>
        <span className="sr-only">Loading {meta.short}…</span>
        {/* top bar: menu, home, title, search, buttons */}
        <div className="flex h-[58px] items-center gap-2 border-b border-border bg-surface px-3">
          <div className="h-9 w-11 animate-pulse rounded-lg bg-surface2" /><div className="h-9 w-9 animate-pulse rounded-lg bg-surface2" />
          <div className="h-4 w-24 animate-pulse rounded bg-surface2" />
          <div className="ml-auto flex items-center gap-2"><div className="h-9 w-14 animate-pulse rounded-full bg-surface2" /><div className="h-9 w-14 animate-pulse rounded-full bg-surface2" /><div className="h-9 w-9 animate-pulse rounded-full bg-surface2" /></div>
        </div>
        {/* tabs */}
        <div className="flex gap-3 border-b border-border bg-surface px-4 py-3">{[64, 76, 52, 70].map((w, i) => <div key={i} className="h-4 animate-pulse rounded bg-surface2" style={{ width: w }} />)}</div>
        <div className="mx-auto flex w-full max-w-[1280px] flex-1 gap-8 px-4 py-6 sm:px-6">
          {/* side list (wide screens only, like the real page) */}
          <div className="hidden w-[260px] shrink-0 space-y-3 lg:block">{[80, 62, 90, 70, 84, 58, 76, 66, 88, 60].map((w, i) => <div key={i} className="h-8 animate-pulse rounded-lg bg-surface2" style={{ width: w + '%' }} />)}</div>
          {/* chapter: heading, intro, a card, paragraphs, a table */}
          <div className="min-w-0 flex-1 space-y-4">
            <div className="h-8 w-3/5 animate-pulse rounded-lg bg-surface2" />
            <div className="h-4 w-2/5 animate-pulse rounded bg-surface2" />
            <div className="space-y-2 pt-2">{[100, 96, 88, 60].map((w, i) => <div key={i} className="h-4 animate-pulse rounded bg-surface2" style={{ width: w + '%' }} />)}</div>
            <div className="h-32 animate-pulse rounded-xl bg-surface2 sm:h-40" />
            <div className="h-6 w-2/5 animate-pulse rounded-lg bg-surface2" />
            <div className="space-y-2">{[100, 92, 97, 74].map((w, i) => <div key={i} className="h-4 animate-pulse rounded bg-surface2" style={{ width: w + '%' }} />)}</div>
            <div className="h-28 animate-pulse rounded-xl bg-surface2" />
          </div>
        </div>
      </div>
    );
  }
  const content = ready.live?.() ?? ready;
  return <Guide key={meta.id + (content.key ?? '')} meta={meta} D={content.D as never} api={{ loadMermaid: () => import('mermaid').then((m) => m.default), ...content.api }} />;
}
