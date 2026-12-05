// IS113 "MVC Map" tab: follow a request through the folders, see how files import each other, and open any file.
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { useG } from '../../guide/state';
import { enter, riseSwap } from '../../guide/motion';
import type { CourseView } from '../../guide/Guide';
import { SideColumn, SideGroup, SideHeader, SideItem } from '../../ui/SideNav';
import { FILES, TRACES, type FileId, type SkelFile } from './skeletonFiles';

// which page is open, shared by the side list and the pane
type Page = { kind: 'trace'; key: string; step: number } | { kind: 'wiring' } | { kind: 'file'; id: FileId };
let page: Page = { kind: 'trace', key: 'list', step: 0 };
const subs = new Set<() => void>();
const go = (p: Page) => { page = p; subs.forEach((f) => f()); };
const usePage = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => page);

const IDS = Object.keys(FILES) as FileId[];
const name = (id: FileId) => FILES[id].path.split('/').pop()!;
const LINK = /require\(|module\.exports|^exports\.|include\(|res\.render\(/;

function Nav() {
  const p = usePage();
  const g = useG();
  const open = (next: Page) => { go(next); g.setNavOpen(false); };
  return (<>
    <SideHeader>MVC map</SideHeader>
    <SideGroup title="Follow a request">
      {TRACES.map((t) => <SideItem key={t.key} ico="➡️" title={t.title} raw on={p.kind === 'trace' && p.key === t.key} onClick={() => open({ kind: 'trace', key: t.key, step: 0 })} />)}
    </SideGroup>
    <SideGroup title="Connections">
      <SideItem ico="🔗" title="Import and export" raw on={p.kind === 'wiring'} onClick={() => open({ kind: 'wiring' })} />
    </SideGroup>
    <SideGroup title="Files">
      {IDS.map((id) => <SideItem key={id} ico="📄" title={name(id)} raw on={p.kind === 'file' && p.id === id} onClick={() => open({ kind: 'file', id })} />)}
    </SideGroup>
  </>);
}

/** A file's code with the working lines lit; the box scrolls itself to the first of them. */
function Code({ file, mark }: { file: SkelFile; mark?: string[] }) {
  const box = useRef<HTMLPreElement>(null);
  const lines = file.code.split('\n');
  const lit = (l: string) => (mark ? mark.some((m) => l.includes(m)) : LINK.test(l));
  useEffect(() => {
    const el = box.current, first = el?.querySelector<HTMLElement>('.on');
    if (el && first && mark) el.scrollTo({ top: first.offsetTop - 48, behavior: 'smooth' });
    else el?.scrollTo({ top: 0 });
  }, [file, mark]);
  return (
    <figure className="mvc-code">
      <figcaption>{file.path}</figcaption>
      <pre ref={box} tabIndex={0}><code>{lines.map((l, i) => <span key={i} className={lit(l) ? 'on' : undefined}>{l || ' '}</span>)}</code></pre>
    </figure>
  );
}

const Chip = ({ id }: { id: FileId }) => <button type="button" className="mvc-chip" onClick={() => go({ kind: 'file', id })}>{FILES[id].path}</button>;

function TracePage({ k, step }: { k: string; step: number }) {
  const t = TRACES.find((x) => x.key === k)!;
  const s = t.steps[step], last = step === t.steps.length - 1;
  const set = (n: number) => go({ kind: 'trace', key: k, step: n });
  const nextTrace = TRACES[(TRACES.indexOf(t) + 1) % TRACES.length];
  return (<>
    <div className="mvc-pick" role="group" aria-label="Request to follow">
      {TRACES.map((x) => <button key={x.key} type="button" aria-pressed={x.key === k} onClick={() => go({ kind: 'trace', key: x.key, step: 0 })}>{x.title}</button>)}
    </div>
    <h2><code>{t.start}</code></h2>
    <ol className="mvc-path">
      {t.steps.map((x, i) => (
        <li key={i}><button type="button" aria-current={i === step ? 'step' : undefined} className={i < step ? 'done' : undefined} onClick={() => set(i)}>
          {i === step && <motion.i layoutId="mvc-here" aria-hidden="true" />}<small>{i + 1}</small><span>{FILES[x.file].folder || 'server.js'}</span>
        </button></li>))}
    </ol>
    <motion.div key={`${k}-${step}`} {...enter(riseSwap)}><p className="mvc-say">{s.say}</p></motion.div>
    <Code file={FILES[s.file]} mark={s.mark} />
    {last && <p className="mvc-end">{t.end}</p>}
    <div className="mvc-row">
      <button type="button" className="btn ghost" disabled={!step} onClick={() => set(step - 1)}>Back</button>
      {last
        ? <button type="button" className="btn" onClick={() => go({ kind: 'trace', key: nextTrace.key, step: 0 })}>Next request</button>
        : <button type="button" className="btn" onClick={() => set(step + 1)}>Next step</button>}
    </div>
  </>);
}

const PAIRS: [string, string, string, string][] = [
  ['Export one thing', 'module.exports = router;', 'const clubRoutes = require("./routes/club-routes");\nserver.use("/clubs", clubRoutes);', 'You get back exactly that thing, under any name you like. Used by routers.'],
  ['Export several by name', 'exports.getAllClubs = () => Club.find();\nexports.findById = (id) => Club.findById(id);', 'const Club = require("../models/club-model");\nawait Club.getAllClubs();', 'You get an object holding each export. Used by controllers, models and middleware.'],
  ['Installed package', '// nothing to write: npm install express', 'const express = require("express");', 'No ./ or ../ means look in node_modules or Node itself.'],
  ['EJS partial', '<!-- views/common/nav.ejs -->', "<%- include('common/nav') %>", 'Views do not use require. <%- keeps the HTML unescaped.'],
];

function Wiring() {
  return (<>
    <h2>Import and export</h2>
    <p className="mvc-say">A file shares nothing until it exports it. Paths start from the file that is doing the importing: <code>./</code> is the same folder, <code>../</code> is one folder up.</p>
    {PAIRS.map(([title, out, into, why]) => (
      <section key={title} className="mvc-card">
        <h3>{title}</h3>
        <div className="mvc-pair">
          <div><b>Exporting file</b><pre><code>{out}</code></pre></div>
          <div><b>Importing file</b><pre><code>{into}</code></pre></div>
        </div>
        <p>{why}</p>
      </section>))}
    <h3>Who imports whom</h3>
    <ul className="mvc-uses">
      {IDS.filter((id) => FILES[id].uses.length).map((id) => (
        <li key={id}><Chip id={id} /><div><span>uses</span>{FILES[id].uses.map((u) => <Chip key={u} id={u} />)}</div></li>))}
    </ul>
  </>);
}

function FilePage({ id }: { id: FileId }) {
  const f = FILES[id];
  const usedBy = IDS.filter((x) => FILES[x].uses.includes(id));
  return (<>
    <h2>{f.path}</h2>
    <p className="mvc-say">{f.job}</p>
    <div className="mvc-links">
      {!!f.uses.length && <div><span>Uses</span>{f.uses.map((u) => <Chip key={u} id={u} />)}</div>}
      {!!usedBy.length && <div><span>Used by</span>{usedBy.map((u) => <Chip key={u} id={u} />)}</div>}
    </div>
    <Code file={f} />
  </>);
}

function Skeleton() {
  const p = usePage();
  const pane = useRef<HTMLDivElement>(null);
  const where = p.kind === 'file' ? p.id : p.kind === 'trace' ? p.key : p.kind;
  useEffect(() => { pane.current?.scrollTo({ top: 0 }); }, [where]);
  return (<>
    <SideColumn label="MVC map"><Nav /></SideColumn>
    <div className="pane mvc" ref={pane} tabIndex={0}>
      <div className="mvc-in">
        {p.kind === 'trace' ? <TracePage k={p.key} step={p.step} /> : p.kind === 'wiring' ? <Wiring /> : <FilePage id={p.id} />}
      </div>
    </div>
  </>);
}

export const VIEWS: CourseView[] = [{ key: 'mvc', ico: '🧩', label: 'MVC', x: ' Map', View: Skeleton, Nav }];
