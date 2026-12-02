// Refreshes the Week 11 code archive blocks from the cleaned course folder (new look/wk11). The app there is the finished
// solution, so it replaces the solution files (sx21) and only the starting-point files whose change is pure cleanup. Re-runnable.
import fs from 'fs';
const R = (process.argv[2] || 'C:/Users/legen/VS CODE/WAD2/new look') + '/wk11/app/';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const WANT = { sx18: ['src/stores/products.js'], sx20: ['src/views/ProductsView.vue'], sx21: null };
let n = 0;
for (const t of D.THEORY) {
  if (!(t.id in WANT)) continue;
  t.html = t.html.replace(/(<code>(src\/[^<]*)<\/code>[\s\S]*?<pre class="code"><code>)([\s\S]*?)(<\/code><\/pre>)/g, (all, head, path, old, tail) => {
    if (WANT[t.id] && !WANT[t.id].includes(path)) return all;
    if (!fs.existsSync(R + path)) return all;
    const next = esc(fs.readFileSync(R + path, 'utf8').replace(/\r/g, '').trim()) + '\n';
    if (next !== old) { n++; console.log(t.id, path); }
    return head + next + tail;
  });
}
fs.writeFileSync(F, JSON.stringify(D));
console.log('blocks updated', n);
