import type { CSSProperties } from 'react';
import type { CourseId } from '../courses/registry';

/* One small moving picture per course, showing what you do in it. Colours come from the card's accent. */
const delay = (s: number, extra?: Record<string, string>) => ({ animationDelay: `${s}s`, ...extra }) as CSSProperties;

const SCENES: Record<CourseId, React.ReactNode> = {
  // a query reading down a table
  dbm: (<>
    <rect className="box" x="70" y="18" width="160" height="104" rx="8" />
    <rect className="soft" x="70" y="18" width="160" height="24" rx="8" />
    <rect className="hl scan" x="76" y="49" width="148" height="18" rx="4" />
    {[58, 80, 102].map((y) => <g key={y}><rect className="ink" x="84" y={y - 3} width="30" height="6" rx="3" /><rect className="dim" x="128" y={y - 3} width="44" height="6" rx="3" /><rect className="dim" x="186" y={y - 3} width="28" height="6" rx="3" /></g>)}
    <path className="line" d="M118 24v90M178 24v90" />
  </>),
  // a request going to the server and a response coming back
  wad1: (<>
    <rect className="box" x="26" y="30" width="100" height="80" rx="8" />
    <path className="line" d="M26 48h100" />
    <circle className="acc" cx="37" cy="39" r="3" /><circle className="dim" cx="47" cy="39" r="3" />
    <rect className="ink" x="38" y="60" width="52" height="7" rx="3.5" /><rect className="dim" x="38" y="76" width="74" height="6" rx="3" /><rect className="acc" x="38" y="90" width="34" height="11" rx="4" />
    {[34, 62, 90].map((y, i) => <g key={y}><rect className="box" x="214" y={y - 4} width="62" height="24" rx="5" /><circle className="acc glow" style={delay(i * 0.5)} cx="226" cy={y + 8} r="3.5" /><rect className="dim" x="238" y={y + 5} width="26" height="6" rx="3" /></g>)}
    <path className="wire flow" d="M130 58h80" /><path className="wire flow back" d="M210 86h-80" />
    <circle className="acc travel" cx="130" cy="58" r="5" style={delay(0, { '--dx': '80px' })} />
    <circle className="ink travel" cx="210" cy="86" r="5" style={delay(1.2, { '--dx': '-80px' })} />
  </>),
  // a terminal pipeline being typed
  cf: (<>
    <rect className="box" x="48" y="18" width="204" height="104" rx="8" />
    <path className="line" d="M48 38h204" />
    <circle className="acc" cx="60" cy="28" r="3" /><circle className="dim" cx="70" cy="28" r="3" /><circle className="dim" cx="80" cy="28" r="3" />
    <text className="code acc" x="60" y="58">$</text><text className="code ink" x="74" y="58">ls | grep log | wc -l</text>
    <rect className="cover type" x="72" y="46" width="162" height="17" />
    {[74, 88].map((y, i) => <rect key={y} className="dim build" style={delay(1 + i * 0.25)} x="60" y={y - 4} width={i ? 74 : 112} height="6" rx="3" />)}
    <text className="code acc" x="60" y="108">$</text><rect className="acc blink" x="74" y="98" width="7" height="12" />
  </>),
  // bars changing places
  algo: (<>
    {[[0, 40, 128], [1, 78, -32], [2, 56, 64], [3, 24, -96], [4, 92, 0], [5, 66, -64]].map(([i, h, dx], k) => (
      <rect key={i} className={`sort ${k % 3 === 0 ? 'acc' : 'bar'}`} style={delay(k * 0.07, { '--dx': `${dx === 128 ? 96 : dx === -96 ? -96 : dx / 2}px` })} x={58 + i * 32} y={116 - h} width="22" height={h} rx="4" />))}
    <path className="line" d="M46 118h208" />
  </>),
  // a token walking through a process
  bpas: (<>
    <path className="wire" d="M42 70h34M130 70h30M196 70h54M178 52v-22h46v40M178 88v22h46v-40" />
    <circle className="box strong" cx="30" cy="70" r="12" />
    <rect className="box" x="76" y="52" width="54" height="36" rx="8" /><rect className="dim" x="88" y="67" width="30" height="6" rx="3" />
    <path className="box strong" d="M178 52l18 18-18 18-18-18z" /><path className="mark" d="M172 64l12 12M184 64l-12 12" />
    <circle className="box end" cx="262" cy="70" r="12" />
    <circle className="acc token" r="6" />
  </>),
  // a screen being put together, then clicked
  idp: (<>
    <rect className="box" x="100" y="10" width="100" height="124" rx="14" />
    <rect className="ink build" style={delay(0)} x="114" y="26" width="46" height="8" rx="4" />
    <rect className="soft build" style={delay(0.25)} x="114" y="42" width="72" height="36" rx="6" />
    <rect className="dim build" style={delay(0.5)} x="114" y="86" width="60" height="6" rx="3" />
    <g className="press"><rect className="acc" x="114" y="102" width="72" height="18" rx="9" /></g>
    <path className="cursor point" d="M158 110l14 12-7 1 4 8-4 2-4-8-4 5z" />
  </>),
  // a loop running line by line
  ctp: (<>
    <rect className="box" x="52" y="16" width="196" height="110" rx="8" />
    <rect className="hl scan" x="58" y="44" width="184" height="20" rx="4" />
    <text className="code ink" x="68" y="36">total = <tspan className="acc">0</tspan></text>
    <text className="code ink" x="68" y="58"><tspan className="acc">for</tspan> x <tspan className="acc">in</tspan> marks:</text>
    <text className="code ink" x="92" y="80">total += x</text>
    <text className="code ink" x="68" y="102"><tspan className="acc">print</tspan>(total)</text>
  </>),
  // data flowing down a component tree
  wad2: (<>
    <path className="wire flow" d="M150 44v18H82v20M150 62h68v20M150 62v20" />
    <rect className="box strong" x="112" y="18" width="76" height="28" rx="7" /><text className="code acc" x="150" y="36" textAnchor="middle">&lt;App&gt;</text>
    {[82, 150, 218].map((x, i) => <g key={x}><rect className="box" x={x - 28} y="82" width="56" height="40" rx="7" /><rect className="acc glow" style={delay(i * 0.4)} x={x - 18} y="92" width="36" height="7" rx="3.5" /><rect className="dim" x={x - 18} y="106" width="24" height="6" rx="3" /></g>)}
  </>),
};

export default function Scene({ id }: { id: CourseId }) {
  return <svg className="scene" viewBox="0 0 300 140" aria-hidden="true" focusable="false">{SCENES[id]}</svg>;
}
