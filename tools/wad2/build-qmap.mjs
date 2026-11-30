// Builds tools/wad2/q-map.json: old file / exercise names -> question number, from the renamed course folder.
//   node tools/wad2/build-qmap.mjs "C:/Users/legen/VS CODE/WAD2/new look"
import fs from 'fs';
import { pairs } from './pairs-lib.mjs';
const ROOT = (process.argv[2] || 'C:/Users/legen/VS CODE/WAD2/new look').replace(/\\/g, '/');
const P = pairs(ROOT); const M = {}; const F = {}; // F[wk][oldFileName] = new file name // M[wk][oldKey] = Q
const put = (wk, k, q) => { M[wk] = M[wk] || {}; if (M[wk][k] && M[wk][k] !== q) M[wk][k] = -1; else M[wk][k] = q; };
for (const x of P) {
  const wk = +/^wk(\d+)/.exec(x.n)[1];
  const rel = x.n.replace(/^wk\d+\//, '');
  let q = wk === 10 ? /^q(\d+)\//.exec(rel) : /(?:^|\/)q(\d+)(?:[-.][^/]*)?(?:\.[a-z]+)?$/.exec(rel);
  if (!q) continue; q = +q[1];
  for (const o of x.o) {
    const base = o.split('/').pop(); (F[wk] = F[wk] || {})[base] = x.n.split('/').pop(); put(wk, base, q); put(wk, base.replace(/\.[a-z]+$/, ''), q);
    const ex = /\/(?:Ex|ex)(\d+[a-z]?)(?:\/|[ -]|$)/.exec(o + '/') || /^wk\d+\/wk\d+ex(\d+)$/.exec(o);
    if (ex && !/example/i.test(o) && !/\/setup\//.test(o)) put(wk, 'Ex' + ex[1], q);
  }
}
for (const wk of Object.keys(M)) for (const k of Object.keys(M[wk])) {
  const m = /^(Ex\d+)(View)?$/.exec(k); if (m) put(+wk, m[1], M[wk][k]);
  const e = /^Example(\d+)(View)?$/.exec(k); if (e) put(+wk, 'Example' + e[1], M[wk][k]);
}
// names that carry no folder or number in the file name, and the Week 10 folders (shared app files there are ambiguous on purpose)
Object.assign(M[2], { Ex2: 10, ex2: 10 }); Object.assign(M[3], { Ex1: 2, Ex2: 6, Ex3: 12 }); Object.assign(M[6], { HomeView: 11 });
M[10] = { Ex1: 1, Ex2: 2, Ex2a: 3, Ex3: 4, Ex3a: 5 };
for (const wk of Object.keys(M)) for (const k of Object.keys(M[wk])) if (M[wk][k] === -1) { console.log('ambiguous', wk, k); delete M[wk][k]; }
fs.writeFileSync('tools/wad2/q-map.json', JSON.stringify({ M, F }, null, 1));
for (const wk of Object.keys(M)) console.log('wk' + wk, Object.entries(M[wk]).filter(([k]) => /^(Ex|Example)\d+[a-z]?$|^wk\d+(ex|example)\d+$/.test(k)).map(([k, v]) => k + '>' + v).join(' '));
