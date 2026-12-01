// Groups the fragments of each Vue directive topic by sub-topic (no more "X, then X in detail"), merges duplicate topics
// (promises, CORS) and moves the debugging pages into one chapter. Runs once on tools/wad2/data-before-q.json
// (apply-q.mjs turns that into data.json); topics already done carry t.regrouped.
import fs from 'fs';
import { splitBlocks } from './blocks.mjs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const W = D.THEORY;
const get = (id) => W.find((t) => t.id === id);
const h4 = (s) => `<h4>${s}</h4>`;
/** spec items: number = keep that block, 'h4:Text' = new sub-heading, other string = new HTML. Blocks not listed are dropped as duplicates. */
const SPEC = {
  n54: ['h4:Plain attributes', 0, 14, 1, 2, 13, 'h4:Attributes that are present or absent', 15, 16, 4, 5, 'h4:Switching classes on and off', 6, 7, 8, 9, 17, 18, 19, 20, 'h4:Inline styles', 10, 11],
  n55: [0, 1, 2, 'h4:Events and handler arguments', 6, 7, 8, 9, 10, 4, 'h4:Modifiers', 11, 12, 13, 14, 15, 'h4:Slide notes', 3],
  n56: [0, 1, 2, 3, 4, 8, 'h4:What v-model binds, per element', 11, 12, 9, 'h4:Modifiers',
    '<table><thead><tr><th>Modifier</th><th>Effect</th><th>Example</th></tr></thead><tbody>' +
    '<tr><td><code>.lazy</code></td><td>Update on <code>change</code> (field loses focus or Enter) instead of on every keystroke</td><td><code>&lt;input v-model.lazy="msg"&gt;</code></td></tr>' +
    '<tr><td><code>.number</code></td><td>Convert the input to a Number before storing it</td><td><code>&lt;input v-model.number="age"&gt;</code> (<code>[wk5 Ex3.vue]</code>: <code>x</code>, <code>y</code> in a calculator)</td></tr>' +
    '<tr><td><code>.trim</code></td><td>Remove whitespace from the start and end</td><td><code>&lt;input v-model.trim="msg"&gt;</code> (<code>[TRIAL26 q3.vue]</code>)</td></tr></tbody></table>', 15, 16, 17],
  n57: [0, 1, 2, 'h4:Keys and index', 3, 12, 13, 'h4:Tables', 4, 5, 'h4:Filtering with computed', 6, 7, 16, 8, 'h4:Editing the list', 9, 10, 17],
  n58: [0, 9, 1, 2, 'h4:computed, methods and watch compared', 3, 4, 'h4:computed or a method call?', 10, 11, 12, 13, 5, 'h4:Read-only', 14, 15, 'h4:computed or watch?', 17, 18, 6, 7, 19],
  n53: [0, 1, 2, 3, 8, 4, 5, 6, 7],
  n51: [0, 1, 2, 'h4:Expressions, not statements', 3, 7, 4, 8, 9, 'h4:Not inside attributes, and v-html', 5, 10],
  n49: [0, 1, 2, 'h4:The three blocks', 5, 6, 7, 8, 'h4:Scoped styles', 9, 3],
};
for (const [id, spec] of Object.entries(SPEC)) {
  const t = get(id); if (t.regrouped) continue;
  const B = splitBlocks(t.html);
  t.html = spec.map((x) => (typeof x === 'number' ? B[x] : x.startsWith('h4:') ? h4(x.slice(3)) : x)).join('\n');
  t.regrouped = true;
}

// ---- merge duplicate topics: the content moves, the id stays as an alias
const ALIAS = { n13: 'n67', n92: 'n76' };
const p = get('n67'), o = get('n13');
if (o && !p.regrouped) {
  const O = splitBlocks(o.html), P = splitBlocks(p.html);
  p.title = 'Promises, <code>async/await</code> and <code>fetch</code>';
  p.html = [...P, h4('The same pattern with <code>fetch()</code> (Week 1)'), O[2], O[4], O[5], O[6]].join('\n');
  p.regrouped = true;
}
const c = get('n76'), s = get('n92');
if (s && !c.regrouped) {
  const S = splitBlocks(s.html);
  c.title = 'CORS: why your call may be blocked, and the server fix';
  c.html = [...splitBlocks(c.html), h4('On the server (Express)'), S[0], S[1], S[2], S[3]].join('\n');
  c.regrouped = true;
}
D.THEORY = W.filter((t) => !ALIAS[t.id]);
const re = new RegExp("'(" + Object.keys(ALIAS).join('|') + ")'", 'g');
for (const t of D.THEORY) t.html = t.html.replace(re, (m, k) => "'" + ALIAS[k] + "'");
// debugging pages live together
for (const id of ['n103', 'n64']) { const t = get(id); if (t) t.group = 'Debugging & mistakes'; }
fs.writeFileSync(F, JSON.stringify(D));
// the practice index and the other generated data point at theory ids too
const PF = 'tools/wad2/practice-src-before-q.json', PS = fs.readFileSync(PF, 'utf8');
fs.writeFileSync(PF, PS.replace(re, (m, k) => "'" + ALIAS[k] + "'").replace(new RegExp('"(' + Object.keys(ALIAS).join('|') + ')"', 'g'), (m, k) => '"' + ALIAS[k] + '"'));
console.log('ok', D.THEORY.length);
