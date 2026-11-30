// old file -> new file pairing used by code-archive.mjs (same logic as the rename audit)
import fs from 'fs'; import crypto from 'crypto';
const walk = (d, o = []) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = d + '/' + f.name; if (f.isDirectory()) { if (['node_modules', '.git', 'previous PDFs', 'new look'].includes(f.name)) continue; walk(p, o); } else o.push(p); } return o; };
const h = (p) => crypto.createHash('md5').update(fs.readFileSync(p)).digest('hex');
export const MANUAL = {
  'wk2/q1.html': 'wk2/wk2examples/wk2example1.html', 'wk2/q22.html': 'wk2/wk2solutions/Ex5/ex5.html', 'wk2/q25.html': 'wk2/wk2examples/wk2example17.html',
  'wk2/q27-feedback.html': 'wk2/wk2solutions/Ex6/feedback.html', 'wk2/q27-home.html': 'wk2/wk2solutions/Ex6/home.html', 'wk2/q27-register.html': 'wk2/wk2solutions/Ex6/register.html',
  'wk2/q31.html': 'wk2/wk2solutions/Ex7/ex7.html', 'wk2/q4-page1.html': 'wk2/wk2examples/wk2ex4pg1.html', 'wk2/q4-page2.html': 'wk2/wk2examples/wk2ex4pg2.html', 'wk2/q4-page3.html': 'wk2/wk2examples/wk2ex4pg3.html',
  'wk2/q5-page1.html': 'wk2/wk2solutions/Ex1/ex1-Page1.html', 'wk2/q5-page2.html': 'wk2/wk2solutions/Ex1/ex1-Page2.html', 'wk2/q5-page3.html': 'wk2/wk2solutions/Ex1/ex1-Page3.html', 'wk2/q9.html': 'wk2/wk2examples/wk2example7.html',
  'wk3/q23.html': 'wk3/wk3solutions/ex6/album/ex6-album.html',
  'wk4/app/src/components/q15.vue': 'wk4/wk4examples/src/components/Example11.vue',
  'wk6/app/src/views/q3.vue': 'wk6/wk6resource/src/views/Ex1View.vue', 'wk6/app/src/views/q6.vue': 'wk6/wk6resource/src/views/Ex2View.vue', 'wk6/app/src/views/q7.vue': 'wk6/wk6resource/src/views/Ex3View.vue',
  'wk6/app/src/components/BlogPost.vue': 'wk6/wk6resource/src/components/BlogPost.vue',
  'wk10/q1/SimpleFunction.spec.js': 'wk10/resource/Ex1 (unit testing functions)/resource/SimpleFunction.spec.js',
  'wk1/q3.html': 'wk1/wk1ex1', 'wk1/q4.html': 'wk1/wk1ex3', 'wk1/q5.html': 'wk1/wk1ex4',
};
export function pairs(NEW) {
  const OLD = NEW.replace(/\/new look$/, '');
  const oldF = walk(OLD).map((p) => p.slice(OLD.length + 1)).filter((r) => !/^(Labs|Extra|Claude)/.test(r));
  const oh = {}; for (const r of oldF) (oh[h(OLD + '/' + r)] = oh[h(OLD + '/' + r)] || []).push(r);
  return walk(NEW).map((p) => p.slice(NEW.length + 1)).filter((r) => !/^previous PDFs|\.pdf$/.test(r)).map((r) => { const m = oh[h(NEW + '/' + r)]; const man = MANUAL[r]; return { n: r, o: man ? [man] : (m || []), exact: !man && !!m }; });
}
