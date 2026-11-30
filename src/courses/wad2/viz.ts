/**
 * Live visuals for IS216 (WAD2): a card that sits under a code block and shows what that code looks like.
 * Each demo is a small sandboxed page; the controls rewrite its CSS/HTML live, and a readout shows the exact code.
 * Add a demo by adding an object to DEMOS: `ch` is the chapter title and `at` is text found in the code block it follows.
 */
import { bundle } from './play';

type S = Record<string, string>;
type Ctl =
  | { id: string; label: string; opts: string[]; val: string }
  | { id: string; label: string; min: number; max: number; step?: number; unit?: string; val: number }
  | { id: string; label: string; check: true; val: boolean }
  | { id: string; label: string; btn: true };
interface Demo {
  id: string; ch: string; at: string; title: string;
  body: (s: S) => string;       // HTML inside #root
  css: (s: S) => string;        // CSS for the page
  code: (s: S) => string;       // the CSS/HTML that is applied right now (shown under the page)
  note?: (s: S) => string;      // one-line explanation that changes with the controls
  ctl?: Ctl[];
  vw?: boolean;                 // show the Phone / Tablet / Desktop switcher (media queries and Bootstrap breakpoints react)
  h?: number;                   // fixed page height (otherwise fitted to the content, max 520)
  bs?: boolean;                 // load Bootstrap (offline bundle) into the page
}

const E = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ln = (a: number, b: number): [number, number] => (a === b ? [a, a + 1] : a < b ? [a, b] : [b, a]); // grid lines: reversed lines swap, equal lines span 1
const px = (v: string | number) => v + 'px';
const SVG = (w: number, h: number, bg: string, t: string) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${bg}"/><text x="50%" y="50%" fill="#fff" font-family="sans-serif" font-size="${h / 6 | 0}" text-anchor="middle" dominant-baseline="middle">${t}</text></svg>`);
const sel = (id: string, label: string, opts: string[], val = opts[0]): Ctl => ({ id, label, opts, val });
const rng = (id: string, label: string, min: number, max: number, val: number, step = 1, unit = 'px'): Ctl => ({ id, label, min, max, step, unit, val });

const DEMOS: Demo[] = [
  /* ───────── 7 · position ───────── */
  {
    id: 'position', ch: 'CSS layout', at: '.relative { position: relative', title: 'position: static, relative, absolute, fixed, sticky', h: 300,
    ctl: [sel('pos', 'B: position', ['static', 'relative', 'absolute', 'fixed', 'sticky'], 'relative'), rng('top', 'top', -40, 120, 20, 10), rng('left', 'left', -40, 120, 30, 10), rng('z', 'B: z-index', 0, 3, 0), sel('pp', 'parent: position', ['static', 'relative'], 'relative')],
    body: () => '<div class="p"><div class="a">A · static</div><div class="b">B · the box we move</div><div class="c">C · z-index: 1</div><div class="sp">parent keeps going…<br>scroll this page ↓</div></div><div class="fill">page continues…<br>keep scrolling ↓</div>',
    css: (s) => `.p{position:${s.pp};margin:10px 0 0 4px;border:2px dashed #94a3b8;border-radius:8px;padding:10px;height:420px;background:#f1f5f9}
.p::before{content:"parent · position: ${s.pp}";${s.pp === 'relative' ? 'position:absolute;top:-9px;left:10px;' : 'display:block;margin:-6px 0 6px;'}background:#fff;padding:0 6px;font:600 11px monospace;color:#475569}
.a,.b,.c{height:44px;margin-bottom:8px;padding:10px;border-radius:6px;font-weight:600;color:#fff}
.a{background:#64748b}.c{background:#e11d48;position:relative;z-index:1;margin:-22px 0 0 70px;width:60%}
.b{background:#2563eb;position:${s.pos};${s.pos === 'static' ? '' : `top:${s.top}px;left:${s.left}px;`}z-index:${s.z};${s.pos === 'static' ? '' : 'box-shadow:0 4px 12px #0003;'}width:60%}
.sp{margin-top:130px;color:#64748b;font-size:12px}.fill{height:520px;padding:20px 4px;color:#94a3b8;background:repeating-linear-gradient(#fff 0 39px,#e2e8f0 39px 40px)}`,
    code: (s) => `.parent { position: ${s.pp}; }\n.b { position: ${s.pos};${s.pos === 'static' ? '' : ` top: ${s.top}px; left: ${s.left}px;`} z-index: ${s.z}; }`,
    note: (s) => ({
      static: 'static is the default: top/left/z-index are ignored and B sits in normal flow.',
      relative: 'relative: B is shifted from where it would normally be, but its original space stays reserved (see the gap). Other boxes do not move.',
      absolute: s.pp === 'relative' ? 'absolute: B leaves the flow (C moves up into its space) and top/left are measured from the nearest positioned parent: the dashed box.' : 'absolute with a static parent: there is no positioned ancestor, so top/left are measured from the whole page, not the dashed box. Set the parent to relative to fix it.',
      fixed: 'fixed: measured from the browser window and does not move when you scroll the page. Scroll to check.',
      sticky: 'sticky: behaves like relative until you scroll past its top offset, then it sticks there, but only while its parent is still in view.',
    } as S)[s.pos] + (+s.z && s.pos === 'static' ? ' (z-index does nothing on a static box.)' : ''),
  },
  /* ───────── 6 · box model ───────── */
  {
    id: 'box', ch: 'CSS core', at: 'border-radius: 10%', title: 'The box model: content, padding, border, margin',
    ctl: [rng('w', 'width', 60, 160, 120, 10), rng('p', 'padding', 0, 30, 16, 2), rng('b', 'border', 0, 12, 4, 1), rng('m', 'margin', 0, 30, 16, 2), sel('bs', 'box-sizing', ['content-box', 'border-box'])],
    body: () => '<div class="m"><div class="box"><div class="c">content</div></div></div><div class="lg"><i class="x1"></i>margin <i class="x2"></i>border <i class="x3"></i>padding <i class="x4"></i>content</div>',
    css: (s) => `.m{display:flow-root;width:max-content;max-width:100%;background:#fed7aa;outline:1px dashed #f97316}
.box{width:${s.w}px;padding:${s.p}px;border:${s.b}px solid #7c3aed;margin:${s.m}px;box-sizing:${s.bs};background:#bbf7d0}
.c{background:#93c5fd;min-height:34px;display:grid;place-items:center;font-size:12px;overflow:hidden}
.lg{margin-top:12px;font-size:12px;color:#475569}.lg i{display:inline-block;width:12px;height:12px;vertical-align:-1px;margin:0 3px 0 8px;border-radius:3px}
.x1{background:#fed7aa}.x2{background:#7c3aed}.x3{background:#bbf7d0}.x4{background:#93c5fd}`,
    code: (s) => `.box {\n  width: ${s.w}px;\n  padding: ${s.p}px;\n  border: ${s.b}px solid;\n  margin: ${s.m}px;\n  box-sizing: ${s.bs};\n}`,
    note: (s) => { const c = s.bs === 'border-box', W = +s.w, P = +s.p, B = +s.b, M = +s.m; const tot = c ? W : W + 2 * P + 2 * B; return `${c ? 'border-box: width includes padding and border, so the box is exactly ' + W + 'px and the content shrinks to ' + Math.max(0, W - 2 * P - 2 * B) + 'px.' : 'content-box (default): width is only the content, so the box grows to ' + W + ' + 2×' + P + ' + 2×' + B + ' = ' + tot + 'px.'} Margin adds ${2 * M}px of space outside, so it takes ${tot + 2 * M}px in the layout.`; },
  },
  /* ───────── 6 · centring ───────── */
  {
    id: 'center', ch: 'CSS core', at: '.centerdiv1', title: 'Centring with margin: auto, fixed vs flexible width', vw: true,
    ctl: [sel('r', 'width rule', ['width: 800px', 'max-width: 800px', 'width: 50%'])],
    body: () => '<div class="c">margin: auto<br><small>box</small></div>',
    css: (s) => `.c{margin:auto;${s.r};background:#c7d2fe;border:2px solid #6366f1;padding:14px;text-align:center;font-weight:600}`,
    code: (s) => `.box {\n  ${s.r};\n  margin: auto;\n}`,
    note: (s) => s.r === 'width: 800px' ? 'A fixed 800px box is centred on a wide screen but cannot shrink: on Phone it spills out and the page scrolls sideways.' : s.r.startsWith('max') ? 'max-width lets the box shrink on small screens and stops it growing past 800px. Auto side margins share the spare space equally, which centres it.' : 'A percentage width follows the screen, so it is always half as wide and centred.',
  },
  /* ───────── 7 · flexbox ───────── */
  {
    id: 'flex', ch: 'CSS layout', at: 'flex-wrap: wrap;', title: 'Flexbox: direction, alignment, wrapping',
    ctl: [sel('d', 'flex-direction', ['row', 'row-reverse', 'column', 'column-reverse']), sel('j', 'justify-content', ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly']), sel('a', 'align-items', ['stretch', 'flex-start', 'center', 'flex-end', 'baseline']), sel('w', 'flex-wrap', ['nowrap', 'wrap']), rng('g', 'gap', 0, 32, 12, 4), sel('f', 'item flex', ['(none)', 'flex: 1', 'item 2 only: flex: 2'])],
    body: () => '<div class="f">' + [1, 2, 3, 4, 5].map((n) => `<div class="i i${n}">${n}</div>`).join('') + '</div><div class="ax"></div>',
    css: (s) => `.f{display:flex;flex-direction:${s.d};justify-content:${s.j};align-items:${s.a};flex-wrap:${s.w};gap:${s.g}px;height:${s.d.startsWith('column') ? 280 : 200}px;border:2px dashed #94a3b8;border-radius:8px;background:#f8fafc;padding:6px}
.i{${s.d.startsWith('column') ? 'min-width:56px' : 'flex:0 1 64px;min-width:0'};padding:10px;background:#2563eb;color:#fff;font-weight:700;text-align:center;border-radius:6px}.i2{padding:24px 10px;background:#7c3aed}.i3{padding:4px 10px;background:#0891b2}.i4{padding:34px 10px;background:#e11d48}.i5{background:#d97706}
${s.f === 'flex: 1' ? '.i{flex:1}' : s.f.startsWith('item') ? '.i2{flex:2}' : ''}
.ax{margin-top:8px;font-size:12px;color:#475569}.ax::after{content:"main axis: ${s.d.startsWith('column') ? '↓ top to bottom' : '→ left to right'}${s.d.endsWith('reverse') ? ' (reversed)' : ''} · cross axis: ${s.d.startsWith('column') ? 'across' : 'up and down'}"}`,
    code: (s) => `.container {\n  display: flex;\n  flex-direction: ${s.d};\n  justify-content: ${s.j};   /* main axis */\n  align-items: ${s.a};   /* cross axis */\n  flex-wrap: ${s.w};\n  gap: ${s.g}px;\n}${s.f === 'flex: 1' ? '\n.item { flex: 1; }' : s.f.startsWith('item') ? '\n.item:nth-child(2) { flex: 2; }' : ''}`,
    note: (s) => (s.d.startsWith('column') ? 'In a column the axes swap: justify-content now works vertically and align-items horizontally.' : 'justify-content spreads items along the main axis (left to right); align-items places them on the cross axis (up and down).') + (s.a === 'stretch' ? ' With stretch, items without a set height grow to fill the container.' : '') + (s.w === 'nowrap' ? ' nowrap squeezes items onto one line.' : ' wrap lets items drop to the next line when they run out of room.'),
  },
  /* ───────── 7 · grid ───────── */
  {
    id: 'grid', ch: 'CSS layout', at: 'grid-template-columns: 200px 1fr 200px', title: 'Grid: columns, rows, gap',
    ctl: [sel('c', 'grid-template-columns', ['200px 1fr 200px', '1fr 1fr 1fr', 'repeat(3, 1fr)', '1fr 2fr', 'repeat(auto-fit, minmax(110px, 1fr))']), rng('g', 'gap', 0, 24, 12, 4), sel('s', 'header/footer', ['grid-column: 1 / -1', 'none'])],
    body: () => '<div class="gr"><div class="h">header</div>' + [1, 2, 3, 4, 5, 6].map((n) => `<div class="it">${n}</div>`).join('') + '<div class="ft">footer</div></div>',
    css: (s) => `.gr{display:grid;grid-template-columns:${s.c};gap:${s.g}px;background:#e2e8f0;padding:8px;border-radius:8px}.gr>div{background:#2563eb;color:#fff;font-weight:700;padding:14px 8px;text-align:center;border-radius:6px;min-width:0}
.h{background:#0f766e!important}.ft{background:#475569!important}${s.s === 'none' ? '' : '.h,.ft{grid-column:1 / -1}'}`,
    code: (s) => `.grid-container {\n  display: grid;\n  grid-template-columns: ${s.c};\n  gap: ${s.g}px;\n}${s.s === 'none' ? '' : '\nheader, footer { grid-column: 1 / -1; }'}`,
    note: (s) => s.c.includes('200px') ? 'Fixed, flexible, fixed: the side columns stay 200px and the middle takes whatever is left. On a narrow phone the two 200px columns alone are wider than the screen, so the middle column shrinks to nothing and the grid spills out sideways: that is why you switch to fewer columns in a media query.' : s.c.includes('auto-fit') ? 'auto-fit with minmax() makes the grid responsive on its own: as many 110px+ columns as fit, with no media query.' : 'fr units share the free space in proportion, so 1fr 2fr gives the second column twice the width.',
  },
  /* ───────── 7 · grid areas ───────── */
  {
    id: 'areas', ch: 'CSS layout', at: 'grid-template-areas: "header header"', title: 'grid-template-areas: name the regions, then move them',
    ctl: [sel('l', 'layout', ['sidebar left', 'sidebar right', 'stacked (mobile)']), rng('g', 'gap', 0, 24, 10, 2)],
    body: () => '<div class="pg"><header>header</header><aside>sidebar</aside><main>main</main><footer>footer</footer></div>',
    css: (s) => { const L = s.l.startsWith('sidebar l'); const R = s.l.startsWith('sidebar r'); return `.pg{display:grid;gap:${s.g}px;min-height:230px;grid-template-columns:${L ? '1fr 3fr' : R ? '3fr 1fr' : '1fr'};grid-template-rows:auto 1fr auto;grid-template-areas:${L ? '"header header" "sidebar main" "footer footer"' : R ? '"header header" "main sidebar" "footer footer"' : '"header" "main" "sidebar" "footer"'}}
.pg>*{padding:12px;border-radius:6px;color:#fff;font-weight:700;display:grid;place-items:center}header{grid-area:header;background:#0f766e}aside{grid-area:sidebar;background:#7c3aed}main{grid-area:main;background:#2563eb}footer{grid-area:footer;background:#475569}`; },
    code: (s) => { const L = s.l.startsWith('sidebar l'), R = s.l.startsWith('sidebar r'); return `.page {\n  display: grid;\n  grid-template-columns: ${L ? '1fr 3fr' : R ? '3fr 1fr' : '1fr'};\n  grid-template-areas: ${L ? '"header header"\n                       "sidebar main"\n                       "footer footer"' : R ? '"header header"\n                       "main sidebar"\n                       "footer footer"' : '"header"\n                       "main"\n                       "sidebar"\n                       "footer"'};\n}`; },
    note: () => 'Each child only says which area it belongs to (grid-area: sidebar). Changing the template string rearranges the page without touching the HTML.',
  },
  /* ───────── 7 · grid span ───────── */
  {
    id: 'span', ch: 'CSS layout', at: '.item { grid-column: 2 / 5', title: 'grid-column / grid-row: which grid lines the item spans',
    ctl: [rng('cs', 'column start', 1, 6, 2, 1, ''), rng('ce', 'column end', 2, 7, 5, 1, ''), rng('rs', 'row start', 1, 3, 1, 1, ''), rng('re', 'row end', 2, 4, 2, 1, '')],
    body: (s) => { const [cs, ce] = ln(+s.cs, +s.ce), [rs, re] = ln(+s.rs, +s.re); let c = ''; for (let r = 1; r <= 3; r++) for (let k = 1; k <= 6; k++) c += `<div class="cell" style="grid-column:${k};grid-row:${r}">${r === 1 ? 'col ' + k : ''}</div>`; return `<div class="sg">${c}<div class="itm" style="grid-column:${cs}/${ce};grid-row:${rs}/${re}">.item<br>spans ${ce - cs} col × ${re - rs} row</div></div><div class="ln">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<b>${n}</b>`).join('')}<span>column lines</span></div>`; },
    css: () => `.sg{display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(3,52px);gap:4px;padding:4px;background:#cbd5e1;border-radius:8px}.cell{background:#f1f5f9;font-size:11px;color:#64748b;padding:2px 4px;border-radius:3px}
.itm{background:#2563ebcc;color:#fff;font-weight:700;font-size:12px;padding:8px;border-radius:5px;z-index:1;border:2px solid #1e3a8a;overflow:hidden}
.ln{display:flex;justify-content:space-between;margin-top:6px;font-size:11px;color:#475569}.ln b{width:1.4em;text-align:center;background:#e2e8f0;border-radius:3px}.ln span{display:none}`,
    code: (s) => { const [cs, ce] = ln(+s.cs, +s.ce), [rs, re] = ln(+s.rs, +s.re); return `.item {\n  grid-column: ${+s.cs} / ${+s.ce};   /* spans ${ce - cs} column${ce - cs > 1 ? 's' : ''} */\n  grid-row: ${+s.rs} / ${+s.re};      /* spans ${re - rs} row${re - rs > 1 ? 's' : ''} */\n}`; },
    note: (s) => (+s.ce < +s.cs || +s.re < +s.rs ? 'End line is before the start line, so the browser swaps them (5 / 2 behaves like 2 / 5). ' : +s.ce === +s.cs || +s.re === +s.rs ? 'Start and end are the same line, so the item spans just 1 track. ' : '') + 'Numbers are grid LINES, not cells. There is one more line than there are columns: 6 columns have lines 1 to 7. The end line is exclusive, so 2 / 5 covers columns 2, 3 and 4.',
  },
  /* ───────── 7 · media query ───────── */
  {
    id: 'media', ch: 'CSS layout', at: '@media (min-width: 768px)', title: 'Media query: the layout reacts to the screen width', vw: true,
    ctl: [sel('bp', 'min-width breakpoint', ['768px', '600px', '992px'])],
    body: () => '<div class="container"><div class="bx">Box 1</div><div class="bx">Box 2</div><div class="bx">Box 3</div></div>',
    css: (s) => `.container{padding:1rem;background:#e0e7ff;border-radius:8px;position:relative;padding-top:2.2rem}.container::before{content:"below ${s.bp}: padding 1rem, boxes stacked";position:absolute;top:8px;left:12px;font:600 12px monospace;color:#3730a3}
.bx{background:#4f46e5;color:#fff;padding:14px;margin:6px;border-radius:6px;font-weight:700;flex:1}
@media (min-width:${s.bp}){.container{padding:2rem;display:flex;background:#dcfce7;padding-top:2.6rem}.container::before{content:"≥ ${s.bp}: padding 2rem, display:flex → side by side";color:#166534}.bx{background:#16a34a}}`,
    code: (s) => `.container { padding: 1rem; }\n\n@media (min-width: ${s.bp}) {\n  .container { padding: 2rem; display: flex; }\n}`,
    note: (s) => `Switch between Phone (375), Tablet (768) and Desktop (1024). The media query turns on once the screen is at least ${s.bp} wide, so the boxes go from stacked to side by side and the colours change.`,
  },
  /* ───────── 6 · cascade ───────── */
  {
    id: 'cascade', ch: 'CSS core', at: '<!-- 1. INLINE', title: 'Which rule wins? Specificity and the cascade',
    ctl: [{ id: 'tag', label: 'h2 { color: green }  (tag)', check: true, val: true }, { id: 'cls', label: '.alert { color: blue }  (class)', check: true, val: false }, { id: 'idr', label: '#main { color: orange }  (id)', check: true, val: false }, { id: 'inl', label: 'style="color: red"  (inline)', check: true, val: false }, { id: 'imp', label: 'h2 { color: purple !important }', check: true, val: false }],
    body: (s) => `<h2 id="main" class="alert" style="margin:0${s.inl === '1' ? ';color:red' : ''}">CAUTION: Icy Road Conditions</h2>`,
    css: (s) => `${s.tag === '1' ? 'h2{color:green}' : ''}${s.cls === '1' ? '.alert{color:blue}' : ''}${s.idr === '1' ? '#main{color:orange}' : ''}${s.imp === '1' ? 'h2{color:purple!important}' : ''}h2{font-size:20px}`,
    code: (s) => [s.tag === '1' && 'h2 { color: green; }              /* tag: 0-0-1 */', s.cls === '1' && '.alert { color: blue; }          /* class: 0-1-0 */', s.idr === '1' && '#main { color: orange; }         /* id: 1-0-0 */', s.imp === '1' && 'h2 { color: purple !important; }  /* !important beats all */', s.inl === '1' && '<h2 style="color: red;">         /* inline: beats id, class, tag */'].filter(Boolean).join('\n') || '(no rule: browser default, black)',
    note: (s) => { const w = s.imp === '1' ? 'purple (!important)' : s.inl === '1' ? 'red (inline style)' : s.idr === '1' ? 'orange (id)' : s.cls === '1' ? 'blue (class)' : s.tag === '1' ? 'green (tag)' : 'black (default)'; return `Winner: ${w}. Order of strength: !important › inline › id › class › tag. When two rules tie, the one written later wins.`; },
  },
  /* ───────── 8 · tables ───────── */
  {
    id: 'table', ch: 'CSS components & extras', at: 'table, th, td { border: 1px dashed blue', title: 'Table borders, collapse and zebra stripes',
    ctl: [sel('bc', 'border-collapse', ['separate', 'collapse']), sel('bs', 'border-style', ['dashed', 'solid', 'dotted', 'double']), { id: 'z', label: 'zebra stripes (nth-child)', check: true, val: true }],
    body: () => '<table><tr><th>Name</th><th>Role</th><th>Score</th></tr><tr><td>Amy</td><td>Dev</td><td>82</td></tr><tr><td>Ben</td><td>Design</td><td>74</td></tr><tr><td>Cat</td><td>QA</td><td>91</td></tr><tr><td>Dan</td><td>Ops</td><td>68</td></tr></table><p class="h">Hover a row to see tr:hover.</p>',
    css: (s) => `table{width:100%;border-collapse:${s.bc}}table,th,td{border:${s.bs === 'double' ? 4 : 1}px ${s.bs} blue}th,td{padding:8px;text-align:left}th{background:green;color:#fff}${s.z === '1' ? 'tr:nth-child(odd) td{background:#b9ceb9}' : ''}tr:hover td{background:#facc15!important}.h{font-size:12px;color:#64748b}`,
    code: (s) => `table, th, td { border: 1px ${s.bs} blue; }\ntable { border-collapse: ${s.bc}; width: 100%; }\nth { background-color: green; color: white; }${s.z === '1' ? '\ntr:nth-child(odd) { background-color: #b9ceb9; }' : ''}\ntr:hover { background-color: gold; }`,
    note: (s) => s.bc === 'separate' ? 'separate (default): every cell keeps its own border, so you see a double line between cells.' : 'collapse merges neighbouring borders into a single line.',
  },
  /* ───────── 8 · transition ───────── */
  {
    id: 'transition', ch: 'CSS components & extras', at: '.btn { transition: background-color', title: 'transition: hover the button',
    ctl: [rng('d', 'duration', 0, 1500, 200, 100, 'ms'), sel('e', 'timing function', ['ease', 'linear', 'ease-in', 'ease-out', 'ease-in-out']), rng('y', 'lift (translateY)', 0, 24, 2, 2), sel('p', 'transition-property', ['background-color, transform', 'all', 'none'])],
    body: () => '<p class="h">Hover (or tap) the button ↓</p><button class="btn">Hover me</button>',
    css: (s) => `.btn{background:#14b8a6;color:#fff;border:0;border-radius:8px;padding:12px 24px;font:700 15px system-ui;cursor:pointer;transition:${s.p === 'none' ? 'none' : s.p === 'all' ? `all ${s.d}ms ${s.e}` : `background-color ${s.d}ms ${s.e}, transform ${s.d}ms ${s.e}`}}.btn:hover{background:#0f766e;transform:translateY(-${s.y}px)}.h{margin:0 0 12px;font-size:12px;color:#64748b}`,
    code: (s) => `.btn { transition: ${s.p === 'none' ? 'none' : s.p === 'all' ? `all ${s.d}ms ${s.e}` : `background-color ${s.d}ms ${s.e}, transform ${s.d}ms ${s.e}`}; }\n.btn:hover { background: #0f766e; transform: translateY(-${s.y}px); }`,
    note: (s) => s.p === 'none' || s.d === '0' ? 'With no transition the change is instant.' : 'The browser fills in the frames between the normal state and :hover over the chosen time. The same transition plays in reverse when the mouse leaves.',
  },
  /* ───────── 8 · keyframes ───────── */
  {
    id: 'keyframes', ch: 'CSS components & extras', at: '@keyframes fade-in', title: '@keyframes: press Replay',
    ctl: [sel('k', 'keyframes', ['fade-in', 'slide-up', 'grow']), rng('d', 'animation-duration', 100, 3000, 800, 100, 'ms'), sel('e', 'timing function', ['ease-out', 'linear', 'ease-in-out', 'steps(4)']), sel('n', 'iteration-count', ['1', '3', 'infinite']), sel('f', 'fill-mode', ['forwards', 'none']), { id: 'r', label: '↺ Replay', btn: true }],
    body: (s) => `<div class="stg" data-s="${E(JSON.stringify(s))}"><div class="modal">Modal box</div></div>`, // body changes with every control, so the animation replays
    css: (s) => `.stg{height:120px;display:grid;place-items:center;background:#f1f5f9;border-radius:8px;overflow:hidden}.modal{background:#2563eb;color:#fff;padding:18px 28px;border-radius:10px;font-weight:700;animation:${s.k} ${s.d}ms ${s.e} ${s.n} ${s.f}}
@keyframes fade-in{from{opacity:0}to{opacity:1}}@keyframes slide-up{from{transform:translateY(60px);opacity:0}to{transform:none;opacity:1}}@keyframes grow{from{transform:scale(.2)}to{transform:scale(1)}}`,
    code: (s) => `@keyframes ${s.k} { ${({ 'fade-in': 'from { opacity: 0; } to { opacity: 1; }', 'slide-up': 'from { transform: translateY(60px); opacity: 0; } to { transform: none; opacity: 1; }', grow: 'from { transform: scale(0.2); } to { transform: scale(1); }' } as S)[s.k]} }\n.modal { animation: ${s.k} ${s.d}ms ${s.e} ${s.n} ${s.f}; }`,
    note: (s) => s.f === 'forwards' ? 'forwards keeps the last keyframe after the animation ends.' : 'With fill-mode none the box jumps back to its normal style when the animation ends (watch the end).',
  },
  /* ───────── 9 · Bootstrap grid ───────── */
  {
    id: 'bsgrid', ch: 'Bootstrap: grid & utilities', at: 'class="col-sm-8"', title: 'Bootstrap grid: columns stack, then sit side by side', bs: true, vw: true,
    ctl: [sel('p', 'column classes', ['col  |  col  |  col', 'col-sm-8  |  col-sm-4', 'col-12 col-md-8  |  col-12 col-md-4', 'col-6 col-md-3  |  col-6 col-md-3  |  col-12 col-md-6', 'col-12 col-md-8 col-lg-6  |  col-6 col-lg-3  |  col-6 col-lg-3']), sel('g', 'gutter', ['g-2', 'g-0', 'g-4'])],
    body: (s) => `<div class="mb-2"><span class="badge text-bg-dark"><span class="d-sm-none">xs · below 576px</span><span class="d-none d-sm-inline d-md-none">sm · 576px and up</span><span class="d-none d-md-inline d-lg-none">md · 768px and up</span><span class="d-none d-lg-inline">lg · 992px and up</span></span></div><div class="container"><div class="row ${s.g}">${s.p.split('|').map((c) => c.trim()).map((c, i) => `<div class="${c}"><div class="p-2 text-white rounded" style="background:${['#2563eb', '#7c3aed', '#0891b2'][i]};font:600 12px monospace">${c}</div></div>`).join('')}</div></div>`,
    css: () => '.container{padding:6px;background:#f1f5f9;border-radius:6px}',
    code: (s) => `<div class="row ${s.g}">\n${s.p.split('|').map((c) => `  <div class="${c.trim()}">...</div>`).join('\n')}\n</div>`,
    note: () => 'The row has 12 units per line. A column class like col-md-8 means "take 8 of 12 from the md breakpoint up"; below it, the column is full width and stacks. Try Phone, Tablet and Desktop.',
  },
  {
    id: 'imgfluid', ch: 'Bootstrap: grid & utilities', at: 'class="img-fluid"', title: 'img-fluid: images that shrink with the screen', bs: true, vw: true,
    ctl: [sel('c', 'image class', ['(none)', 'img-fluid', 'w-100', 'img-fluid rounded-circle', 'img-thumbnail'])],
    body: (s) => `<img src="${SVG(900, 260, '#0f766e', '900 × 260 image')}" ${s.c === '(none)' ? '' : `class="${s.c}"`} alt="demo">`,
    css: () => '',
    code: (s) => `<img src="a.png"${s.c === '(none)' ? '' : ` class="${s.c}"`}>`,
    note: (s) => s.c === 'img-fluid rounded-circle' ? 'rounded-circle only makes a true circle on a SQUARE image. This one is wide, so you get an oval: crop to 1:1 first.' : s.c === 'img-thumbnail' ? 'img-thumbnail adds a border, padding and rounded corners, and also shrinks with its container (max-width: 100%).' : s.c === '(none)' ? 'A plain image keeps its real 900px width, so on Phone it overflows and the page scrolls sideways.' : s.c === 'w-100' ? 'w-100 forces 100% width, so it also stretches small images bigger than their real size.' : 'img-fluid sets max-width: 100%; height: auto, so the image shrinks to fit its container but never grows past its real size.',
  },
  /* ───────── 10 · Bootstrap navbar ───────── */
  {
    id: 'navbar', ch: 'Bootstrap: components & workflow', at: 'navbar-expand-md navbar-light', title: 'Navbar: collapses into a hamburger below the breakpoint', bs: true, vw: true, h: 230,
    ctl: [sel('x', 'expand class', ['navbar-expand-md', 'navbar-expand-sm', 'navbar-expand-lg', '(no expand class)'])],
    body: (s) => `<nav class="navbar ${s.x === '(no expand class)' ? '' : s.x} navbar-light bg-light rounded"><div class="container-fluid"><a class="navbar-brand" href="#">Navbar</a><button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nv" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button><div class="collapse navbar-collapse" id="nv"><ul class="navbar-nav me-auto"><li class="nav-item"><a class="nav-link active" href="#">Home</a></li><li class="nav-item"><a class="nav-link" href="#">Pricing</a></li><li class="nav-item"><a class="nav-link" href="#">About</a></li></ul></div></div></nav><p class="small text-muted mt-2">Tap the hamburger to open the collapsed menu.</p>`,
    css: () => '',
    code: (s) => `<nav class="navbar ${s.x === '(no expand class)' ? '' : s.x + ' '}navbar-light bg-light">…</nav>`,
    note: (s) => s.x === '(no expand class)' ? 'Without an expand class the navbar is always collapsed behind the hamburger.' : `${s.x} keeps the links in a row from that width up; below it they hide behind the hamburger button. Switch Phone, Tablet and Desktop.`,
  },
  {
    id: 'btn', ch: 'Bootstrap: components & workflow', at: 'class="btn btn-primary"', title: 'Buttons: variants and sizes', bs: true,
    ctl: [sel('v', 'variant', ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark', 'link']), sel('s', 'size', ['(default)', 'btn-sm', 'btn-lg']), { id: 'o', label: 'outline', check: true, val: false }],
    body: (s) => { const c = `btn ${s.o === '1' && s.v !== 'link' ? 'btn-outline-' : 'btn-'}${s.v}${s.s === '(default)' ? '' : ' ' + s.s}`; return `<button type="button" class="${c}">Button</button> <button type="button" class="${c}" disabled>Disabled</button>`; },
    css: () => '', code: (s) => `<button class="btn ${s.o === '1' && s.v !== 'link' ? 'btn-outline-' : 'btn-'}${s.v}${s.s === '(default)' ? '' : ' ' + s.s}">Button</button>`,
    note: () => 'Always put btn first and the variant (btn-primary) after it. btn-sm and btn-lg change the size; btn-outline-* keeps only the border and text colour.',
  },
];

/* ───────── component ───────── */
const doc = async (d: Demo) => {
  const lib = d.bs ? await bundle() : '';
  return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${lib}<style>html{scrollbar-width:none}*{box-sizing:border-box}body{margin:0;padding:12px;font:14px/1.45 system-ui,sans-serif;color:#1f2937;background:#fff}</style><style id="v"></style><div id="root"></div>`;
};
const VW = [['Phone', 375], ['Tablet', 768], ['Desktop', 1024]] as const;
const live: Array<() => void> = [];

function build(d: Demo): HTMLElement {
  const s: S = {};
  d.ctl?.forEach((c) => { s[c.id] = 'opts' in c ? c.val : 'check' in c ? (c.val ? '1' : '0') : 'btn' in c ? '' : String(c.val); });
  let W = 0; // 0 = fill the card
  const el = document.createElement('div'); el.className = 'viz'; el.dataset.viz = d.id;
  el.innerHTML = `<div class="viz-h"><span class="viz-t"><b>Live visual</b> ${E(d.title)}</span>${d.vw ? '<div class="viz-vw" role="group" aria-label="Screen size">' + VW.map(([n, w], i) => `<button type="button" data-w="${w}" class="${i === 0 ? 'on' : ''}">${n} <small>${w}</small></button>`).join('') + '</div>' : ''}</div><div class="viz-stage"><iframe title="${E(d.title)}" sandbox="allow-same-origin${d.bs ? ' allow-scripts' : ''}" loading="lazy"></iframe></div><div class="viz-ctl"></div><pre class="viz-code"></pre><p class="viz-note"></p>`;
  const stage = el.querySelector<HTMLElement>('.viz-stage')!, fr = el.querySelector('iframe')!, ctl = el.querySelector<HTMLElement>('.viz-ctl')!, code = el.querySelector('pre')!, note = el.querySelector('.viz-note')!;
  if (d.vw) W = VW[0][1];

  const fit = () => {
    const avail = stage.clientWidth || 300, w = W || avail, k = Math.min(1, avail / w);
    const idoc = fr.contentDocument; let h = d.h || 0;
    if (!h && idoc?.documentElement) { fr.style.height = '10px'; h = Math.min(520, Math.max(90, idoc.documentElement.scrollHeight)); }
    fr.style.maxWidth = 'none'; fr.style.border = '0'; fr.style.transformOrigin = '0 0'; stage.style.overflow = 'hidden'; stage.style.border = '1px solid #94a3b8'; stage.style.borderRadius = '8px'; stage.style.boxSizing = 'content-box'; fr.style.width = w + 'px'; fr.style.height = h + 'px'; fr.style.transform = k < 1 ? `scale(${k})` : ''; stage.style.height = Math.ceil(h * k) + 'px';
  };
  const paint = (full?: boolean) => {
    const idoc = fr.contentDocument; if (!idoc) return;
    const v = idoc.getElementById('v'), root = idoc.getElementById('root'); if (!v || !root) return;
    v.textContent = d.css(s); if (full || d.body(s) !== root.dataset.h) { root.innerHTML = d.body(s); root.dataset.h = d.body(s); }
    code.textContent = d.code(s); note.textContent = d.note?.(s) || '';
    fit(); setTimeout(fit, 60);
  };
  d.ctl?.forEach((c) => {
    const row = document.createElement('label'); row.className = 'viz-c'; const lab = `<span>${E(c.label)}</span>`;
    if ('opts' in c) { if (c.opts.some((o) => o.length > 22)) row.className += ' wide'; row.innerHTML = lab + `<select>${c.opts.map((o) => `<option${o === c.val ? ' selected' : ''}>${E(o)}</option>`).join('')}</select>`; row.querySelector('select')!.onchange = (e) => { s[c.id] = (e.target as HTMLSelectElement).value; paint(); }; }
    else if ('check' in c) { row.className += ' chk'; row.innerHTML = `<input type="checkbox"${c.val ? ' checked' : ''}>` + lab; row.querySelector('input')!.onchange = (e) => { s[c.id] = (e.target as HTMLInputElement).checked ? '1' : '0'; paint(); }; }
    else if ('btn' in c) { row.className = 'viz-c'; row.innerHTML = '<button type="button" class="btn ghost"></button>'; const b = row.querySelector('button')!; b.textContent = c.label; b.onclick = () => paint(true); }
    else { row.innerHTML = `${lab}<span class="rg"><input type="range" min="${c.min}" max="${c.max}" step="${c.step || 1}" value="${c.val}"><output>${c.val}${c.unit ?? 'px'}</output></span>`; const i = row.querySelector('input')!, o = row.querySelector('output')!; i.oninput = () => { s[c.id] = i.value; o.textContent = i.value + (c.unit ?? 'px'); paint(); }; }
    ctl.append(row);
  });
  el.querySelectorAll<HTMLButtonElement>('.viz-vw button').forEach((b) => b.onclick = () => { W = +b.dataset.w!; el.querySelectorAll('.viz-vw button').forEach((x) => x.classList.toggle('on', x === b)); paint(); });
  if (!ctl.children.length) ctl.remove();

  // the page is loaded only when the card is near the screen
  doc(d).then((html) => {
    const go = () => { fr.onload = () => paint(true); fr.srcdoc = html; };
    if (!('IntersectionObserver' in window)) return go();
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: '400px 0px' }); io.observe(el);
    live.push(() => io.disconnect());
  });
  const ro = new ResizeObserver(() => fit()); ro.observe(stage); live.push(() => ro.disconnect());
  return el;
}

/** Puts a live visual under every matching code block of the open lesson. */
export function mountViz(root: HTMLElement, chapter: string) {
  disposeViz();
  const codes = [...root.querySelectorAll<HTMLElement>('.t-code')];
  DEMOS.filter((d) => d.ch === chapter).forEach((d) => {
    const host = codes.find((c) => !c.classList.contains('filecode') && (c.querySelector('.t-code-body')?.textContent || '').includes(d.at));
    if (!host || host.nextElementSibling?.classList.contains('viz')) return;
    host.after(build(d));
  });
}
export function disposeViz() { live.splice(0).forEach((f) => f()); }
