// Extracts the question wording from each week's slide PDF -> tools/wad2/slide-q.json
//   pdftotext "wkN - ....pdf" <dir>/wkN.txt   (plain reading order, no -layout)
//   node tools/wad2/slide-q.mjs <dir>
// Output: { wk: { q: { kind: 'EXAMPLE'|'EXERCISE', title, page, text } } }   (text = cleaned slide wording, blank-line separated paragraphs)
import fs from 'fs';
const DIR = process.argv[2];
const out = {};
const codey = (l) => /[<>{};]|=>|^\s*(\/\/|import |const |let |export |return |\$ |pnpm |npm )|\)\s*$|^\s*[\])}]/.test(l);
for (const wk of [1, 2, 3, 4, 5, 6, 10, 11]) {
  const f = DIR + '/wk' + wk + '.txt';
  if (!fs.existsSync(f)) continue;
  const pages = fs.readFileSync(f, 'utf8').replace(/\r/g, '').split('\f');
  for (const p of pages) {
    const L = p.split('\n').map((s) => s.trim());
    const h = /^(q\d+)\s+(EXAMPLE|EXERCISE)\s+(.+)$/.exec(L.find((l) => l) || '');
    if (!h) continue;
    const ty = L.findIndex((l) => /^(Slides|Code|Output)\s+\d+$/.test(l));
    if (ty < 0 || !/^Slides/.test(L[ty])) continue;
    const q = +h[1].slice(1);
    const o = ((out[wk] = out[wk] || {})[q] = out[wk][q] || { kind: h[2], title: h[3].trim(), page: +L[ty].split(/\s+/)[1], paras: [] });
    const hi = L.findIndex((l) => l);
    const body = L.filter((l, i) => i !== hi && i !== ty && !/SMU Classification/.test(l));
    const paras = []; let cur = [];
    for (const l of body) { if (!l) { if (cur.length) paras.push(cur); cur = []; } else cur.push(l); }
    if (cur.length) paras.push(cur);
    for (const pa of paras) o.paras.push(pa);
  }
}
// clean: drop the old "Exercise N" heading, keep prose lines for examples, keep whole text for exercises
for (const wk of Object.keys(out)) for (const q of Object.keys(out[wk])) {
  const o = out[wk][q];
  let paras = o.paras.map((pa) => pa.filter((l, i) => !(i === 0 && /^(\(HOMEWORK\)|\(Demo\))?\s*Ex(ercise)?\s*\d+[a-z]?\s*(\(Graded\))?:?\s*$/i.test(l))).map((l) => l.replace(/^Exercise \d+[a-z]?\s*[-:–]\s*/i, '').replace(/in Exercise 2\b/, 'in Week 6 Q6')));
  if (o.kind === 'EXAMPLE') paras = paras.map((pa) => pa.filter((l) => !codey(l) && l.length > 3 && !/^(Browser Preview|Output of this code\.?|Example:? .*\.(html|vue|js|css)|.*\bapplied)$/i.test(l) && !/^Browser Preview/i.test(l))).filter((pa) => pa.length);
  paras = paras.filter((pa) => pa.length && (o.kind !== 'EXAMPLE' || pa.join(' ').length >= 40));
  const seen = new Set();
  let text = paras.map((pa) => pa.join(' ').split(/(?<=[.!?])\s+/).filter((x) => { const k = x.trim().toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }).join(' ')).filter(Boolean).join('\n\n');
  if (o.kind === 'EXAMPLE' && (text.length < 40 || (wk === '1' && q === '1'))) text = '';
  const cap = o.kind === 'EXAMPLE' ? 420 : wk === '10' ? 800 : 1500;
  if (text.length > cap) { const cut = text.slice(0, cap); const k = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('\n\n')); text = (k > cap * 0.5 ? cut.slice(0, k + 1) : cut.replace(/\s+\S*$/, '') + '…').trim(); }
  o.text = text; delete o.paras;
}
fs.writeFileSync('tools/wad2/slide-q.json', JSON.stringify(out, null, 1));
for (const wk of Object.keys(out)) console.log('wk' + wk, Object.keys(out[wk]).length, 'qs;', Object.values(out[wk]).filter((o) => o.text).length, 'with text');
