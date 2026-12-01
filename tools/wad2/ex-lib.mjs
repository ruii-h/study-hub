// Helpers for the theory audit: add worked code examples and code explanations to topics in data-before-q.json.
// Every inserted block is a <div class="ex" data-ex="SET">; re-running a script removes its old blocks first.
import fs from 'fs';
import { splitBlocks } from './blocks.mjs';
const F = 'tools/wad2/data-before-q.json';
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const code = (s) => `<pre class="code"><code>${esc(s.replace(/^\n+|\s+$/g, ''))}\n</code></pre>`;
export const ul = (a) => `<ul class="t-rule-list">${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
export const ol = (a) => `<ol>${a.map((x) => `<li>${x}</li>`).join('')}</ol>`;
export const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
export const co = (k, h) => `<div class="callout ${k}"><p>${h}</p></div>`;
export const c = (s) => `<code>${esc(s)}</code>`;
export function start(set) {
  const D = JSON.parse(fs.readFileSync(F, 'utf8'));
  const get = (id) => { const t = D.THEORY.find((x) => x.id === id); if (!t) throw new Error('no topic ' + id); return t; };
  D.THEORY.forEach((t) => { t.html = splitBlocks(t.html).filter((b) => !b.startsWith(`<div class="ex" data-ex="${set}"`)).join('\n'); });
  const added = {};
  /** add(id, html, after): after = substring of the block to insert behind (default: end of topic) */
  const add = (id, html, after) => {
    const t = get(id); const B = splitBlocks(t.html); const blk = `<div class="ex" data-ex="${set}">${html}</div>`;
    if (after == null) B.push(blk); else { const i = B.findIndex((b) => b.includes(after)); if (i < 0) throw new Error(id + ': no block with ' + after); B.splice(i + 1, 0, blk); }
    t.html = B.join('\n'); added[id] = (added[id] || 0) + 1;
  };
  const done = () => { fs.writeFileSync(F, JSON.stringify(D)); console.log(set, 'inserted into', Object.keys(added).length, 'topics', JSON.stringify(added)); };
  return { add, done };
}
