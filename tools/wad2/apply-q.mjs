// Applies the "Week N Qn" naming to the WAD2 notes and swaps in the regenerated code archive.
//   node tools/wad2/apply-q.mjs
// Reads the pristine data (tools/wad2/data-before-q.json), writes tools/wad2/data.json. Re-runnable.
// In prose every old name (wk2example3.html, Example3.vue, Ex2, Exercise 4 ...) becomes "Week 2 Q3", and where the text
// points at code that is in the Code archive the name is a wiki-style link to that Q's section.
// Inside code blocks a file name becomes the real new file name (wk2ex4.css -> q4.css, Example10.vue -> q14.vue) and a
// [bracket] source tag becomes "Week N Qn", so the code still matches the files in the course folder.
import fs from 'fs';
import { SLIDES_HTML } from './slides-map.mjs';
import { ctxHtml } from './slide-ctx.mjs';
import { ABOUT_HTML } from './about.mjs';
const W = JSON.parse(fs.readFileSync('tools/wad2/data-before-q.json', 'utf8'));
const NEWCODE = JSON.parse(fs.readFileSync('tools/wad2/code-new.json', 'utf8'));
const { M: QM, F: FM } = JSON.parse(fs.readFileSync('tools/wad2/q-map.json', 'utf8'));
QM[11] = { Ex1: 1, Ex2: 2, Ex3: 3, Ex4: 4, Ex5: 5 };
const linkable = new Set(NEWCODE.map((e) => e.id));
const log = { unresolved: new Map(), changed: 0 };
const bad = (k) => log.unresolved.set(k, (log.unresolved.get(k) || 0) + 1);

const CTX = { 'Start here': null, HTML: 1, 'JavaScript & web APIs': 1, 'CSS core': 2, 'CSS layout': 2, 'CSS components & extras': 2, 'Bootstrap: grid & utilities': 3, 'Bootstrap: components & workflow': 3, 'Vue basics': 4, 'Vue directives': 4, 'Vue logic & state': 5, 'Vue components & routing': 6, 'Axios concepts': 5, 'Axios CRUD': 5, 'Axios patterns': 5, 'Beyond the syllabus': 5, 'Debugging & mistakes': null, 'Tooling & exam rules': null, 'Testing concepts': 10, 'Unit testing with Vitest': 10, 'Component & integration testing': 10, 'E2E testing with Playwright': 10, 'Vue composables & Pinia': 11, 'Vue routing & guards': 11 };
const ctxOf = (g) => { if (g in CTX) return CTX[g]; const m = /Week (\d+)/.exec(g); return m ? +m[1] : null; };

const qlabel = (wk, q) => 'Week ' + wk + ' Q' + q;
const target = (wk, q) => { if (wk === 11) return q <= 4 ? 'sx21' : 'sx22'; const id = 'cq-w' + wk + '-q' + q; return linkable.has(id) ? id : null; };
const resolve = (wk, key) => { const q = (QM[wk] || {})[key]; return q ? { q, text: qlabel(wk, q), id: target(wk, q) } : null; };

// one text node. mode 'link' = prose (anchors allowed), 'plain' = inside <a>, 'code' = inside <pre>
function rwText(t, ctx, mode) {
  let cur = ctx; // the week named last in this text ("wk4 Example3.vue, Example4.vue; wk5 Ex2.vue")
  const label = (r, orig) => { if (!r) { bad(orig); return orig; } log.changed++; return mode === 'link' && r.id ? '<a class="xl" onclick="go(\'th\',\'' + r.id + '\')">' + r.text + '</a>' : r.text; };
  // shell files of the Vue apps: "wk5 example main.js" -> Week 5 app shell
  t = t.replace(/\bwk(\d+)[ ]?(?:examples?|solutions?)[ ]?(main\.js|App\.vue|router\/index\.js|MainMenu\.vue)/g, (m, wk) => { log.changed++; const id = 'cq-w' + wk + '-app'; return mode === 'link' && linkable.has(id) ? '<a class="xl" onclick="go(\'th\',\'' + id + '\')">Week ' + wk + ' app shell</a>' : 'Week ' + wk + ' app shell'; });
  if (mode === 'code') {
    // real file names first, so code keeps pointing at files that exist
    t = t.replace(/\b(?:wk(\d+)[ ]?)?(wk\d+(?:ex\d+pg\d+|example\d+|ex\d+|mystyle\d+)\.(?:html|css)|(?:Example|Ex)\d+[a-z]?(?:View)?\.vue)(?![\w])/g, (m, wk, file, off) => {
      const before = t.slice(Math.max(0, off - 1), off); const w = wk ? +wk : /^wk(\d)/.exec(file) ? +/^wk(\d)/.exec(file)[1] : cur;
      if (before === '[' || /\[[^\]]*$/.test(t.slice(0, off))) { cur = w; return label(resolve(w, file.replace(/\.[a-z]+$/, '')), m); } // [source tag] in a comment
      const nf = w && FM[w] && FM[w][file]; return nf ? nf : m;
    });
    // bare router/import identifiers: Example10 -> q14 (Q14 as a component name)
    if (cur) t = t.replace(/\b(Example|Ex)(\d+[a-z]?)(View)?(?![\w.])/g, (m, kind, n, view, off) => { const r = resolve(cur, kind + n); if (!r) { bad(m); return m; } const pre = t.slice(Math.max(0, off - 12), off); return /(import |component: |: )$/.test(pre) ? 'Q' + r.q : 'q' + r.q; });
    if (cur) t = t.replace(/\bExercise (\d+[a-z]?)\b/g, (m, n) => label(resolve(cur, 'Ex' + n), m));
    t = t.replace(/\bwk(\d+)(examples|solutions?|example|resource)\b/g, (m, wk) => 'Week ' + wk + ' code');
    return t;
  }
  t = t.replace(/\b(?:wk|Wk)(\d+)[ ]?(?:examples?|solutions?|resource)?[ ]?((?:Example|Ex)\d+[a-z]?)(View)?(?:\.vue)?/g, (m, wk, name) => { cur = +wk; return label(resolve(+wk, name), m); });
  t = t.replace(/\bwk(\d+)(ex\d+pg\d+|ex\d+style|example\d+|ex\d+|mystyle\d+)(?:\.(?:html|css))?\b/g, (m, wk, name) => { cur = +wk; if (/^ex\d+style$/.test(name)) return m; return label(resolve(+wk, 'wk' + wk + name), m); });
  t = t.replace(/\b(Example|Ex)(\d+[a-z]?)((?:\/\d+)+)?(View)?(\.vue)?(?![\w])/g, (m, kind, n, more) => {
    if (cur == null) { bad(m); return m; }
    const first = label(resolve(cur, kind + n), m);
    if (!more) return first;
    return [first, ...more.split('/').filter(Boolean).map((k) => label(resolve(cur, kind + k), kind + k))].join(', ');
  });
  t = t.replace(/\b(Exercise|exercise) (\d+[a-z]?)\b/g, (m, w, n) => { if (cur == null) { bad(m); return m; } return label(resolve(cur, 'Ex' + n), m); });
  t = t.replace(/\bwk(\d+)(examples|solutions?|example|resource)\b/g, (m, wk) => 'Week ' + wk + ' code');
  return t;
}

function rwHtml(html, ctx, keepCode) {
  const parts = html.split(/(<[^>]+>)/); let inA = 0, inPre = 0;
  return parts.map((p) => {
    if (p.startsWith('<')) {
      if (/^<a[\s>]/i.test(p)) inA++; else if (/^<\/a>/i.test(p)) inA = Math.max(0, inA - 1);
      if (/^<pre[\s>]/i.test(p)) inPre++; else if (/^<\/pre>/i.test(p)) inPre = Math.max(0, inPre - 1);
      return p;
    }
    return inPre && keepCode ? p : rwText(p, ctx, inPre ? 'code' : inA ? 'plain' : 'link');
  }).join('');
}

const KEEP = (t) => !/^Code · Week (2|3|4|5|6|10)\b/.test(t.group);
const CTX_TITLE = { 'Vue Router (client-side routing)': 4 }; // this section shows the Week 4 router
const fixT = (t) => { const ctx = CTX_TITLE[t.title] || ctxOf(t.group); return { ...t, title: rwText(t.title, ctx, 'plain'), subtitle: t.subtitle ? rwText(t.subtitle, ctx, 'plain') : t.subtitle, html: rwHtml(t.html, ctx, /^Code ·/.test(t.group)) }; };
const theory = W.THEORY.filter(KEEP).map(fixT);
const cheat = W.CHEAT.map(fixT);

// hand-written replacements in the two archive notes (the old file-by-file index no longer applies)
const idx = theory.find((t) => t.id === 'sx0');
idx.html = '<p>The Code archive has one section per question: <strong>Week 2 Q1</strong>, <strong>Week 2 Q2</strong> and so on. Each section shows every file of that question, in the order of the course folder. The numbers match the slides and the notes, so a name such as <em>Week 4 Q10</em> means the same thing everywhere.</p>'
  + '<h3>How to find a file</h3><p>Every file has a plain-English title plus its path in the course folder, so you can search by what it does (<em>carousel</em>, <em>v-for</em>, <em>watch</em>, <em>grid areas</em>) or by file name. Search results under <strong>Code files</strong> jump straight to the file. In the notes, any code that also lives in the archive carries a link such as <em>Week 3 Q16</em>.</p>'
  + '<h3>What is where</h3><table><thead><tr><th>Chapter</th><th>Contains</th></tr></thead><tbody><tr><td>Week 1 to Week 3</td><td>one HTML or CSS page (or a few linked pages) per question</td></tr><tr><td>Week 4 to Week 6</td><td>one Vue view or component per question, plus the components it imports, and the app shell (menu, router, main file)</td></tr><tr><td>Week 10</td><td>unit, component, integration and Playwright tests per question</td></tr><tr><td>Week 11</td><td>the MiniShop app, grouped by what the files do (stores, views, router)</td></tr></tbody></table>'
  + idx.html.slice(idx.html.indexOf('<h3>Shared Bootstrap shell</h3>'), idx.html.indexOf('<h3>Files not repeated'));
const appB = theory.find((t) => t.id === 'n142');
appB.html = appB.html
  .replace(/<code>Week2Slides\.pdf<\/code>, <code>wk2examples\/\*\.html<\/code>, <code>\*\.css<\/code>/, '<code>Week2Slides.pdf</code>, <code>wk2</code> (Week 2 Q1 to Q31)')
  .replace(/<code>Week3Slides\.pdf<\/code>, <code>wk3examples\/\*\.html<\/code>, <code>Week 3 code<\/code>/, '<code>Week3Slides.pdf</code>, <code>wk3</code> (Week 3 Q1 to Q23)')
  .replace(/<code>Week3Slides\.pdf<\/code>, <code>wk3examples\/\*\.html<\/code>, <code>wk3solutions<\/code>/, '<code>Week3Slides.pdf</code>, <code>wk3</code> (Week 3 Q1 to Q23)');
// playground titles: "wk2 ex2/3/6 · Inline vs internal" -> "Week 2 Q2, Q3, Q8 · Inline vs internal" (Q numbers of the same examples)
const qList = (wk, spec) => {
  const nums = [];
  for (const part of spec.split('/')) { const r = /^(\d+)-(\d+)$/.exec(part); if (r) for (let i = +r[1]; i <= +r[2]; i++) nums.push(i); else nums.push(+part); }
  const qs = [...new Set(nums.map((n) => (QM[wk] || {})['wk' + wk + 'example' + n] || (QM[wk] || {})['Ex' + n]).filter(Boolean))].sort((a, b) => a - b);
  const out = []; for (let i = 0; i < qs.length; i++) { let j = i; while (j + 1 < qs.length && qs[j + 1] === qs[j] + 1) j++; out.push(j - i >= 2 ? 'Q' + qs[i] + '–' + qs[j] : qs.slice(i, j + 1).map((q) => 'Q' + q).join(', ')); i = j; }
  return 'Week ' + wk + ' ' + out.join(', ');
};
W.LESSONS = W.LESSONS.map((l) => ({ ...l, title: l.title.replace(/^wk(\d+) ex([\d/-]+)/, (m, wk, spec) => qList(+wk, spec)) }));
// Exam Practice sources (past-paper walkthroughs) mention the Blog files by their old names
const PS = JSON.parse(fs.readFileSync('tools/wad2/practice-src-before-q.json', 'utf8'));
PS.PRACTICE = PS.PRACTICE.map((x) => ({ ...x, html: rwHtml(x.html, /Walkthrough/.test(x.group) ? 5 : null, false) }));
fs.writeFileSync('tools/wad2/practice-src.json', JSON.stringify(PS));
const n0 = theory.find((t) => t.id === 'n0'); if (n0) n0.html = ABOUT_HTML;
const i3 = theory.findIndex((t) => t.id === 'n3');
theory.splice(i3 + 1, 0, { id: 'n3s', group: 'Start here', title: 'Lecture slides map: where each week is covered', subtitle: 'Slide pages to theory sections and Week N Qn', html: SLIDES_HTML });
for (const e of NEWCODE) { const m = /^cq-w(\d+)-q(\d+)$/.exec(e.id); if (m) e.html = ctxHtml(+m[1], +m[2]) + e.html; }
W.THEORY = [...theory, ...NEWCODE];
W.CHEAT = cheat;
fs.writeFileSync('tools/wad2/data.json', JSON.stringify(W));
console.log('renamed mentions:', log.changed);
console.log('unresolved (left as they were):'); for (const [k, v] of log.unresolved) console.log('  ', v, k);
