import fs from 'fs'; import { splitBlocks } from './blocks.mjs';
const D = JSON.parse(fs.readFileSync('tools/wad2/data-before-q.json', 'utf8'));
const txt = (b) => b.replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
let n = 0; const per = {};
for (const t of D.THEORY) for (const [i, b] of splitBlocks(t.html).entries()) {
  if (!/^<p>/.test(b) && !/^<div class="callout/.test(b)) continue;
  const s = txt(b); const sent = (s.match(/[.!?](\s|$)/g) || []).length; const semi = (s.match(/[;]/g) || []).length;
  const enumr = /\(\d\)|\(a\)|first,|second,|\b1\)/i.test(s);
  if (s.length > 380 || sent >= 4 || semi >= 3 || enumr) { n++; per[t.id] = (per[t.id] || []); per[t.id].push(i + ':' + s.length); }
}
console.log(n, Object.keys(per).length); console.log(Object.entries(per).map(([k, v]) => k + ' ' + v.join(',')).join('\n'));
