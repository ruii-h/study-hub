// IS113 "MVC Map" tab: follow a request through the folders, see how files import each other, and open any file.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { useG } from '../../guide/state';
import { enter, riseSwap } from '../../guide/motion';
import type { CourseView } from '../../guide/Guide';
import { SideColumn, SideGroup, SideHeader, SideItem } from '../../ui/SideNav';
import { FILES, TRACES, type FileId, type SkelFile, type Step } from './skeletonFiles';

// which page is open, shared by the side list and the pane
type Page = { kind: 'home' } | { kind: 'trace'; key: string; step: number } | { kind: 'wiring' } | { kind: 'file'; id: FileId };
let page: Page = { kind: 'home' };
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
    <SideGroup title="Start here">
      <SideItem ico="🗺️" title="How the pieces fit" raw on={p.kind === 'home'} onClick={() => open({ kind: 'home' })} />
    </SideGroup>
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

/** A file's code with the working lines lit. In a trace only those parts are shown, unless the whole file is asked for. */
function Code({ file, mark }: { file: SkelFile; mark?: string[] }) {
  const [whole, setWhole] = useState(false);
  const lines = file.code.split('\n');
  const lit = (l: string) => (mark ? mark.some((m) => l.includes(m)) : LINK.test(l));
  const near = (i: number) => !mark || whole || [i - 1, i, i + 1].some((k) => lines[k] !== undefined && lit(lines[k]));
  return (
    <figure className="mvc-code">
      <figcaption><span>{file.path}</span>{mark && <button type="button" onClick={() => setWhole(!whole)}>{whole ? 'Only these lines' : 'Whole file'}</button>}</figcaption>
      <pre tabIndex={0}><code>{lines.map((l, i) => near(i) ? <span key={i} className={lit(l) ? 'on' : undefined}>{l || ' '}</span> : near(i - 1) ? <span key={i} className="gap">…</span> : null)}</code></pre>
    </figure>
  );
}

const Chip = ({ id }: { id: FileId }) => <button type="button" className="mvc-chip" onClick={() => go({ kind: 'file', id })}>{FILES[id].path}</button>;

type Part = 'browser' | 'server' | 'routes' | 'middleware' | 'controllers' | 'models' | 'views';
const PARTS: [Part, string, string][] = [
  ['browser', 'Browser', 'Sends the request and shows the page that comes back.'],
  ['server', 'server.js', 'Sets up everything once and sends each URL prefix to a router.'],
  ['routes', 'Routes', 'Match a method and URL to a controller function.'],
  ['middleware', 'Middleware', 'Checks the request on the way: call next() or redirect.'],
  ['controllers', 'Controllers', 'The decision maker: read req, ask models, render a view.'],
  ['models', 'Models', 'The only code that reads or writes MongoDB.'],
  ['views', 'Views', 'EJS pages built from whatever the controller passes in.'],
];
const partOf = (id: FileId) => (FILES[id].folder || 'server') as Part;

/** The app drawn once, in the order a request travels. Parts light up as the request reaches them. */
function Diagram({ at, from, steps, onPick }: { at: Part; from?: Part; steps: Step[]; onPick: (i: number) => void }) {
  return (
    <div className="mvc-map">
      {PARTS.map(([part, label]) => {
        const mine = steps.map((s, i) => [s, i] as const).filter(([s]) => partOf(s.file) === part);
        const files = [...new Set(mine.map(([s]) => name(s.file)))].join(', ');
        const used = part === 'browser' || mine.length > 0;
        return (
          <button key={part} type="button" disabled={!mine.length} className={`m-${part}${used ? '' : ' off'}${part === from ? ' from' : ''}`} aria-current={part === at ? 'step' : undefined} onClick={() => onPick(mine[0][1])}>
            <b>{label}</b>
            <small>{part === 'browser' ? 'you' : used ? files : 'not used here'}</small>
            {!!mine.length && <em>{mine.map(([, i]) => i + 1).join(' · ')}</em>}
          </button>);
      })}
    </div>
  );
}

function TracePage({ k, step }: { k: string; step: number }) {
  const t = TRACES.find((x) => x.key === k)!;
  const done = step === t.steps.length; // one extra step: the answer arrives back at the browser
  const s = done ? undefined : t.steps[step];
  const at: Part = s ? partOf(s.file) : 'browser';
  const from: Part = step ? partOf(t.steps[step - 1].file) : 'browser';
  const label = (p: Part) => PARTS.find((x) => x[0] === p)![1];
  const set = (n: number) => go({ kind: 'trace', key: k, step: n });
  const nextTrace = TRACES[(TRACES.indexOf(t) + 1) % TRACES.length];
  return (<>
    <div className="mvc-pick" role="group" aria-label="Request to follow">
      {TRACES.map((x) => <button key={x.key} type="button" aria-pressed={x.key === k} onClick={() => go({ kind: 'trace', key: x.key, step: 0 })}>{x.title}</button>)}
    </div>
    <h2><code>{t.start}</code></h2>
    <div className="mvc-cols">
      <Diagram at={at} from={from === at ? undefined : from} steps={t.steps} onPick={set} />
      <div className="mvc-detail">
        <motion.div key={`say-${k}-${step}`} {...enter(riseSwap)}>
          <p className="mvc-move"><span>Step {step + 1} of {t.steps.length + 1}</span><b>{label(from)} → {label(at)}</b></p>
          {s && <p className="mvc-carry">Passed along: <code>{s.carry}</code></p>}
          <p className="mvc-say">{s ? s.say : t.end}</p>
        </motion.div>
        <div className="mvc-row">
          <button type="button" className="btn ghost" disabled={!step} onClick={() => set(step - 1)}>Back</button>
          {done
            ? <button type="button" className="btn" onClick={() => go({ kind: 'trace', key: nextTrace.key, step: 0 })}>Next request</button>
            : <button type="button" className="btn" onClick={() => set(step + 1)}>Next step</button>}
        </div>
        {s && <Code key={`code-${k}-${step}`} file={FILES[s.file]} mark={s.mark} />}
      </div>
    </div>
  </>);
}

function Home() {
  return (<>
    <h2>How the pieces fit</h2>
    <p className="mvc-say">A request travels down this list, and the page travels back up to the browser. Each part has one job.</p>
    <ol className="mvc-jobs">
      {PARTS.map(([part, label, job]) => (
        <li key={part}>
          <div><b>{label}</b><p>{job}</p></div>
          <div>{IDS.filter((id) => part !== 'browser' && partOf(id) === part).map((id) => <Chip key={id} id={id} />)}</div>
        </li>))}
    </ol>
    <button type="button" className="btn mvc-start" onClick={() => go({ kind: 'trace', key: TRACES[0].key, step: 0 })}>Follow a request</button>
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
        {p.kind === 'home' ? <Home /> : p.kind === 'trace' ? <TracePage k={p.key} step={p.step} /> : p.kind === 'wiring' ? <Wiring /> : <FilePage id={p.id} />}
      </div>
    </div>
  </>);
}

export const VIEWS: CourseView[] = [{ key: 'mvc', ico: '🧩', label: 'MVC', x: ' Map', View: Skeleton, Nav }];
