import fs from 'fs'; import { splitBlocks } from './blocks.mjs';
const D = JSON.parse(fs.readFileSync('tools/wad2/data-before-q.json', 'utf8'));
const apply = process.argv[2] === 'fix'; let total = 0;
for (const t of D.THEORY) { if (/^sx/.test(t.id)) continue; const B = splitBlocks(t.html), seen = new Set(), out = [];
  for (const b of B) { const k = b.replace(/\s+/g, ' '); if (b.length > 60 && !/^<h\d|^<pre/.test(b) && seen.has(k)) { total++; console.log(t.id, t.title.replace(/<[^>]+>/g, '').slice(0, 50), '|', b.replace(/<[^>]+>/g, '').slice(0, 60)); continue; } seen.add(k); out.push(b); }
  if (apply) t.html = out.join('\n'); }
if (apply) fs.writeFileSync('tools/wad2/data-before-q.json', JSON.stringify(D)); console.log('dups', total);
