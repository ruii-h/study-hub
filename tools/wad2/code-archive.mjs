// Rebuilds the WAD2 "Code" archive (Code · Week N groups in tools/wad2/data.json) from the renamed course folder:
//   node tools/wad2/code-archive.mjs "C:/Users/legen/VS CODE/WAD2/new look"
// One section per question: "Week 2 Q4", files in question order. Titles come from the old archive (tools/wad2/code-old.json)
// matched by file name, or from the question menu of the Vue weeks. Re-runnable: it never reads its own output.
import fs from 'fs';
const ROOT = (process.argv[2] || 'C:/Users/legen/VS CODE/WAD2/new look').replace(/\\/g, '/');
const OLDROOT = ROOT.replace(/\/new look$/, '');
const data = JSON.parse(fs.readFileSync('tools/wad2/data.json', 'utf8'));
if (!fs.existsSync('tools/wad2/code-old.json')) {
  fs.writeFileSync('tools/wad2/code-old.json', JSON.stringify(data.THEORY.filter((t) => /^Code|^Appendix/.test(t.group))));
}
const OLD = JSON.parse(fs.readFileSync('tools/wad2/code-old.json', 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dec = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

// ---- old records: week -> basename -> {title, use}
const oldRec = {};
for (const t of OLD) {
  const re = /<h4 class="file"[^>]*><span class="ftitle">([\s\S]*?)<\/span><code>([^<]*)<\/code><\/h4>(?:<p class="use">([\s\S]*?)<\/p>)?/g; let m;
  while ((m = re.exec(t.html))) {
    const p = m[2], wk = /wk(\d+)/.exec(p) || /^(?:Ex|src|tests|vitest)/.test(p) ? null : null;
    const week = (/wk(\d+)/.exec(t.group + ' ' + p) || /Week (\d+)/.exec(t.group) || [])[1];
    const base = p.split('/').pop().replace(/ \(.*$/, '');
    (oldRec[week] = oldRec[week] || {})[base] = { title: m[1].replace(/ — [^—]*$/, ''), use: m[3] || '', path: p };
  }
}
// old name per new file (identical content or the listed pairs), used to carry the old title over
import { pairs } from './pairs-lib.mjs';
const P = pairs(ROOT);

const walk = (d, o = []) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = d + '/' + f.name; if (f.isDirectory()) { if (f.name === 'node_modules') continue; walk(p, o); } else o.push(p); } return o; };
const TEXT = /\.(html|css|vue|js|ts|json)$/;
const SKIP = /(^|\/)(package(-lock)?\.json|pnpm-lock\.yaml|\.[^/]+|jsconfig\.json|eslint\.config\.js|playwright\.config\.js|vite\.config\.js|vitest\.config\.js|README\.md|index\.html|favicon\.ico|e2e\/|assets\/|icons\/|public\/|__tests__\/HelloWorld|stores\/counter\.js|\.vscode\/)/;

const WEEKS = {
  1: { group: 'Code · Week 1 HTML & JS', label: 'Week 1' },
  2: { group: 'Code · Week 2 CSS', label: 'Week 2' },
  3: { group: 'Code · Week 3 Bootstrap', label: 'Week 3' },
  4: { group: 'Code · Week 4 Vue basics', label: 'Week 4' },
  5: { group: 'Code · Week 5 Lists & Axios', label: 'Week 5' },
  6: { group: 'Code · Week 6 Components', label: 'Week 6' },
  10: { group: 'Code · Week 10 Testing', label: 'Week 10' },
};
const entries = []; // {id, group, title, subtitle, html}
const fileBlock = (wk, rel, title, use) => {
  const f = ROOT + '/wk' + wk + '/' + rel; const code = fs.readFileSync(f, 'utf8').replace(/\r/g, '');
  const id = 'w' + wk + '-' + rel.replace(/[^A-Za-z0-9]+/g, '-');
  return '<h4 class="file" id="' + id + '"><span class="ftitle">' + title + '</span><code>wk' + wk + '/' + rel + '</code></h4>' + (use ? '<p class="use">' + use + '</p>' : '') + '<pre class="code"><code>' + esc(code) + '</code></pre>';
};
const SX10 = { 12: 1, 13: 2, 14: 3, 15: 4 };
const old10 = {}; for (const t of OLD) { const q = SX10[+t.id.replace('sx', '')]; if (!/Week 10/.test(t.group) || !q) continue; const re = /<h4 class="file"[^>]*id="f(\d+)"[^>]*><span class="ftitle">([\s\S]*?)<\/span><code>([^<]*)<\/code>/g; let m; while ((m = re.exec(t.html))) { const qq = q === 4 && +m[1] >= 320 ? 5 : q; (old10[qq] = old10[qq] || {})[m[3].split('/').pop()] = { title: m[2], use: '' }; } }
const titleOf = (wk, rel) => {
  if (wk === 10) { const q = +/^q(\d+)/.exec(rel)[1]; return (old10[q] || {})[rel.split('/').pop()] || null; }
  const np = 'wk' + wk + '/' + rel; const pr = P.find((x) => x.n === np);
  for (const o of (pr ? pr.o : [])) { const r = (oldRec[wk] || {})[o.split('/').pop()]; if (r) return r; }
  return null;
};
const menuLabels = (wk, file) => { // "q3 - Program the script section (Exercise 1)" -> {3:'Program the script section'}
  const o = {}; if (!fs.existsSync(ROOT + '/' + file)) return o;
  for (const m of fs.readFileSync(ROOT + '/' + file, 'utf8').matchAll(/>q(\d+) - ([^<]*)</g)) o[+m[1]] = m[2].replace(/\s*\((?:Exercise|Example) \d+\)\s*$/, '').trim();
  return o;
};
const SHORT = (t) => t.replace(/\s*[·—-]\s*(Internal CSS|Box model|Lists|Hover effect)$/i, '').trim();

// Q -> files per week
function qFiles(wk) {
  const base = ROOT + '/wk' + wk;
  let all = walk(base).map((p) => p.slice(base.length + 1)).filter((r) => TEXT.test(r) && !SKIP.test(r));
  if (wk === 10) all = walk(base).map((p) => p.slice(base.length + 1)).filter((r) => TEXT.test(r) && Object.values(W10).some((f) => f(r)));
  const by = {}; const shared = [];
  for (const r of all) {
    let m;
    if (wk === 10) { m = /^q(\d+)\//.exec(r); if (m && W10[+m[1]](r)) (by[+m[1]] = by[+m[1]] || []).push(r); continue; }
    m = /(?:^|\/)q(\d+)(?:[-.][^/]*)?\.(?:html|css|vue)$/.exec(r);
    if (m) (by[+m[1]] = by[+m[1]] || []).push(r); else shared.push(r);
  }
  return { by, shared };
}


const TITLES = {
  1: { 1: 'HTML tags: nav, lists and a styled favourite', 2: 'Semantic tags: article, aside and cite', 3: 'A form with a default select option', 4: 'Debugging JavaScript with Chrome DevTools', 5: 'GET and POST with fetch() and async/await' },
  2: { 1: 'Linking an external stylesheet (orange h1)', 2: 'Inline CSS', 3: 'Internal CSS', 4: 'One shared stylesheet for three pages', 5: 'Inline, internal and external CSS across three pages', 6: 'ID vs class: which colour wins?', 7: 'Classes: .normal overrides the p colour, .center aligns', 8: 'Internal CSS on the Icy Road page', 9: 'Two conflicting h3 rules: the later one wins', 10: 'Element, class and ID colours: what should be green?', 11: 'Colours and units: bisque, vw font size, hex, rgba', 12: 'Classes with display: inline', 13: 'Internal CSS on the Lorem Ipsum page', 14: 'Lists with internal CSS', 15: 'One HTML element displayed differently', 16: 'Box model 1', 17: 'Box model 2', 18: 'Box model 3', 19: 'Box model 4', 20: 'Box model: borders, margins and padding on three boxes', 21: 'Hoverable table', 22: 'Table styling: hotel statistics', 23: 'Hover effect on lists', 24: 'Styling lists on the HTML tags page', 25: 'Positioning: relative, absolute, fixed', 26: 'Styling a form', 27: 'Navigation bar and forms: home, register, feedback', 28: 'Flexbox', 29: 'CSS Grid', 30: 'CSS Grid: grid areas', 31: 'Flexbox and Grid in-class exercise' },
  3: { 1: 'Hello, world: the Bootstrap starter page', 2: 'Hello, world with the grid', 3: 'Grid system 1', 4: 'Grid system 2', 5: 'Grid system 3', 6: 'Grid system: Hello, world layout', 7: 'Text utilities', 8: 'Lists', 9: 'Images', 10: 'Table', 11: 'Buttons', 12: 'Vertical button group', 13: 'Dropdown', 14: 'Collapse', 15: 'Card', 16: 'Carousel', 17: 'Jumbotron', 18: 'About page with a carousel', 19: 'Form', 20: 'Sign-up page', 21: 'Nav tabs', 22: 'Navbar with a search form', 23: 'Album page: Bootstrap navbar and cards' },
  4: { 15: 'Redirect with router.push (logout)' },
  10: { 1: 'Unit tests for functions (Vitest)', 2: 'Student components: component and integration tests', 3: 'CourseReview and RatingSelector (events)', 4: 'Playwright end-to-end tests: login page', 5: 'E2E test of a form: name and score' },
};
const W10 = { 1: (r) => /^q1\/[^/]+\.js$/.test(r) && !/package/.test(r), 2: (r) => /^q2\/(src\/components\/[^/]+\.vue|src\/components\/__tests__\/|vitest\.config\.js)/.test(r) && !/Ex2\.vue$/.test(r) || r === 'q2/src/components/Ex2.vue', 3: (r) => /^q3\/(src\/components\/[^/]+\.vue|src\/components\/__tests__\/)/.test(r), 4: (r) => /^q4\/(index\.html|tests\/)/.test(r), 5: (r) => /^q5\/(src\/components\/Ex2\.vue|tests\/)/.test(r) };
for (const wk of [1, 2, 3, 4, 5, 6, 10]) {
  const { by, shared } = qFiles(wk); const W = WEEKS[wk];
  const menu = wk === 4 || wk === 5 ? menuLabels(wk, 'wk' + wk + '/app/src/components/MainMenu.vue') : wk === 6 ? menuLabels(wk, 'wk6/app/src/views/MainMenuView.vue') : {};
  const used = new Set();
  const nums = Object.keys(by).map(Number).sort((a, b) => a - b);
  for (const q of nums) {
    let files = by[q].sort(); let title = (TITLES[wk] || {})[q] || menu[q];
    // Vue weeks: pull in the components a view imports (first view that imports a component owns it)
    if (wk >= 4 && wk <= 6) {
      const extra = [];
      for (const r of files) { const src = fs.readFileSync(ROOT + '/wk' + wk + '/' + r, 'utf8'); for (const m of src.matchAll(/from '\.\.\/components\/([A-Za-z0-9]+\.vue)'/g)) { const rel = 'app/src/components/' + m[1]; if (!used.has(rel) && fs.existsSync(ROOT + '/wk' + wk + '/' + rel) && !by[q].includes(rel)) { used.add(rel); extra.push(rel); } } }
      // globally registered components are used by tag without an import (e.g. <TheWelcome />)
      for (const r of files) { const src = fs.readFileSync(ROOT + '/wk' + wk + '/' + r, 'utf8'); for (const m of src.matchAll(/<([A-Z][A-Za-z0-9]+)\s*\/?>/g)) { const rel = 'app/src/components/' + m[1] + '.vue'; if (!used.has(rel) && fs.existsSync(ROOT + '/wk' + wk + '/' + rel) && !by[q].includes(rel)) { used.add(rel); extra.push(rel); } } }
      files = [...files, ...extra];
    }
    const recs = files.map((r) => titleOf(wk, r));
    if (!title) { const r0 = recs.find(Boolean); title = r0 ? SHORT(r0.title) : null; }
    if (!title) { const h = /<title>([^<]*)<\/title>/i.exec(fs.readFileSync(ROOT + '/wk' + wk + '/' + files[0], 'utf8')); title = h ? h[1].trim() : files[0].split('/').pop(); }
    const html = files.map((r, i) => {
      const rec = recs[i]; const nm = r.split('/').pop();
      const t = rec ? rec.title : (wk >= 4 && wk <= 6 && /^q\d+\.vue$/.test(nm) ? title : nm.replace(/\.[a-z]+$/, ''));
      return fileBlock(wk, r, esc(dec(t).replace(/^Ex3a: /, '').replace(/ \(Ex3\)$/, '')), rec ? rec.use : '');
    }).join('');
    entries.push({ id: 'cq-w' + wk + '-q' + q, group: W.group, title: W.label + ' Q' + q + ' — ' + esc(dec(title)), subtitle: '', html });
  }
  const sh = shared.filter((r) => wk >= 4 && wk <= 6 && /(^|\/)(MainMenu(View)?\.vue|router\/index\.js|App\.vue|main\.js|ViewPosts\.vue)$/.test(r) && !used.has(r) && !/^app\/src\/components\/(?:[A-Za-z0-9]+)\.vue$/.test(r) || /MainMenu|router|App\.vue|main\.js|ViewPosts/.test(r));
  const shSel = [...new Set(shared.filter((r) => wk >= 4 && wk <= 6 && /(MainMenu(View)?\.vue|router\/index\.js|\/App\.vue|\/main\.js|ViewPosts\.vue)$/.test(r) && !used.has(r)))];
  if (shSel.length) entries.push({ id: 'cq-w' + wk + '-app', group: W.group, title: W.label + ' app shell: menu, router and main files', subtitle: '', html: shSel.map((r) => fileBlock(wk, r, r.split('/').pop().replace(/\.[a-z]+$/, ''), '')).join('') });
}
console.log(entries.map((e) => e.group.replace('Code · ', '') + ' | ' + e.title + ' | files ' + (e.html.match(/<h4 /g) || []).length).join('\n'));
fs.writeFileSync('tools/wad2/code-new.json', JSON.stringify(entries));
