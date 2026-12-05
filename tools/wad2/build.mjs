import { hideAnswers, LAB_META } from './hide-answers.mjs';
// Builds src/courses/wad2/{data.json,style.css} from tools/wad2/data.json (extracted from the standalone WAD2 page).
// Content is kept word for word; only the wrapping (chapters, sections, tables, code, callouts, links) changes.
import fs from 'fs';
import { linkUrls, mapText } from './link-urls.mjs';
const W = JSON.parse(fs.readFileSync('tools/wad2/data.json', 'utf8'));
const out = 'src/courses/wad2';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dec = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

// ---- chapter plan: [track title, [[group, icon, tag, blurb], ...]]
const BLURB = {
  'Start here': 'Scope, exam format and how the four layers fit together.',
  'HTML': 'Start here: scope, exam format and the big picture, then tags, inputs, semantic elements and meta tags.',
  'JavaScript & web APIs': 'The full stack from HTML to database, then events, promises, async/await, fetch and what an API is.',
  'CSS core': 'Attaching CSS, selectors, specificity, the box model, units, text and display.',
  'CSS layout': 'Positioning, flexbox, grid and responsive design.',
  'CSS components & extras': 'Tables, links, lists, forms, variables, animations and pseudo-selectors.',
  'Bootstrap: grid & utilities': 'Install, the 12-column grid, breakpoints and utility classes.',
  'Bootstrap: components & workflow': 'Buttons, cards, forms, navbar, carousel, modal and fixing layouts.',
  'Vue basics': 'Why Vue, project setup, single-file components, ref and expressions.',
  'Vue directives': 'v-if, v-bind, v-on, v-model and v-for.',
  'Vue logic & state': 'computed, watch, lifecycle hooks and localStorage.',
  'Vue components & routing': 'Props, slots, emits, Vue Router and the Options API.',
  'Vue composables & Pinia': 'Week 11: composables, why a store, Pinia state/getters/actions, the MiniShop example and persistence.',
  'Vue routing & guards': 'Week 11: route params, redirects, router.push, navigation guards, the exercises and a recap.',
  'Unit testing with Vitest': 'Verification vs validation, regression and TDD, then describe, it, expect, running Vitest, matchers and choosing test cases.',
  'Component & integration testing': 'The three test types compared, then Vue component tests, stubs, fragile vs robust tests, integration tests and emitted events.',
  'E2E testing with Playwright': 'Load testing, then the tool landscape, installing and recording tests, reading a test and testing a Vue form.',
  'Axios concepts': 'Promises, the four methods, the response object and JSON shape.',
  'Axios CRUD': 'GET, POST, PUT and DELETE with worked code.',
  'Axios patterns': 'Headers, .env keys, CORS, the full CRUD skeleton and a mini project.',
  'Finals': 'Exam format and marks, what to write in full (Vue, Axios, CSS), short Bootstrap, no-code testing worked open-ended and close-ended practice, and an exam-day plan.',
  'Debugging & mistakes': 'Symptom to fix tables and the traps found in the course files.',
  'Tooling & exam rules': 'Running lab projects, marking rules and the rules found in the question scripts.',
  'Code · Index': 'The syllabus code index and the shared Bootstrap shell.',
  'Code · Week 1 HTML & JS': 'Full source of the Week 1 questions (Q1 to Q5).',
  'Code · Week 2 CSS': 'Full source of Week 2 Q1 to Q31.',
  'Code · Week 3 Bootstrap': 'Full source of Week 3 Q1 to Q23.',
  'Code · Week 4 Vue basics': 'Full source of Week 4 Q1 to Q15, plus the app shell.',
  'Code · Week 5 Lists & Axios': 'Full source of Week 5 Q1 to Q20, plus the app shell.',
  'Code · Week 6 Components': 'Full source of Week 6 Q1 to Q14, the components they import, and the app shell.',
  'Code · Week 10 Testing': 'Full source of Week 10 Q1 to Q5: Vitest, component, integration and Playwright tests.',
  'Code · Week 11 Pinia & routing': 'Full source of the Week 11 composable, MiniShop backend, stores, views and Q1 to Q4 solutions.',
  'Appendix': 'Pinia, router guards, and what each file in the course archive was used for.',
};
// 'Start here' is folded into the first two chapters, 'Tooling & exam rules' is dropped and 'Debugging & mistakes' closes the theory
const REGROUP = { n0: 'HTML', n2: 'HTML', n3: 'HTML', n3s: 'HTML', n3g: 'HTML', w10a: 'Unit testing with Vitest', w10b: 'Unit testing with Vitest', w10d: 'Component & integration testing', w10c: 'E2E testing with Playwright' };
W.THEORY.forEach((t) => { if (REGROUP[t.id]) t.group = REGROUP[t.id]; });
const PLAN = [
  ['🌐 Web foundations', 'blue', [['HTML', '🏷️'], ['JavaScript & web APIs', '⚙️']]],
  ['🎨 Styling', 'orange', [['CSS core', '🎯'], ['CSS layout', '📐'], ['CSS components & extras', '🧩'], ['Bootstrap: grid & utilities', '🧱'], ['Bootstrap: components & workflow', '🪟']]],
  ['💚 Vue', 'green', [['Vue basics', '🌱'], ['Vue directives', '🔀'], ['Vue logic & state', '🧠'], ['Vue components & routing', '🧭']]],
  ['🗄️ Data & servers', 'purple', [['Axios concepts', '📡'], ['Axios CRUD', '🔁'], ['Axios patterns', '🧰']]],
  ['🧪 Testing', 'red', [['Unit testing with Vitest', '🔬'], ['Component & integration testing', '🧩'], ['E2E testing with Playwright', '🎭']]],
  ['🍍 Vue II: state & routing', 'green', [['Vue composables & Pinia', '🍍'], ['Vue routing & guards', '🚦']]],
  ['🐞 Exam toolkit', 'yellow', [['Debugging & mistakes', '🐞'], ['Finals', '🏁']]],
];
const CHEAT_GROUPS = [['1 · CSS', '🎨', 'CSS'], ['2 · Bootstrap', '🧱', 'Bootstrap'], ['3 · Vue', '💚', 'Vue'], ['4 · Axios & backend', '📡', 'Axios & backend'], ['5 · Debugging & exam day', '🐞', 'Debugging & exam day']];
const CODE = [['Code · Index', '🗂️'], ['Code · Week 1 HTML & JS', '🌐'], ['Code · Week 2 CSS', '🎨'], ['Code · Week 3 Bootstrap', '🧱'], ['Code · Week 4 Vue basics', '🌱'], ['Code · Week 5 Lists & Axios', '📡'], ['Code · Week 6 Components', '🧩'], ['Code · Week 10 Testing', '🧪'], ['Code · Week 11 Pinia & routing', '🍍'], ['Appendix', '📎']];

// ---- code language detection
function lang(t, hint) {
  const x = dec(t);
  if (/\.vue\b/.test(hint || '')) return 'vue';
  if (/\.html?\b/.test(hint || '')) return 'html';
  if (/\.css\b/.test(hint || '')) return 'css';
  if (/\.(json)\b/.test(hint || '')) return 'json';
  if (/\.(m?js|ts)\b/.test(hint || '')) return 'javascript';
  if (/<template>|<script setup|<style scoped|<script>[\s\S]*<template/.test(x)) return 'vue';
  if (/^\s*(npm|npx|cd|node|git|mkdir|pip|\$)\s/m.test(x) && !/[{;]\s*$/m.test(x.split('\n')[0])) return 'bash';
  if (/^\s*(<!doctype|<[a-z!])/i.test(x)) return 'html';
  if (/^\s*[{\[]\s*"/.test(x) && !/\b(const|let|function)\b/.test(x)) return 'json';
  if (/^\s*[@.#:\w\-\[\], >*+~]+\s*\{[^}]*:[^}]*;?[^}]*\}/m.test(x) && !/\b(const|let|var|function|=>|import|return)\b/.test(x)) return 'css';
  return 'javascript';
}

// ---- links: topic id -> [chapter n, section id]
const chapters = []; // {n,dn,title,icon,tag,blurb,secs:[{id,title,html,sub}]}
const topicLoc = {};
let n = 0;
const dnCount = {};
const addChap = (c, scope) => { c.n = ++n; c.scope = scope; c.dn = dnCount[scope] = (dnCount[scope] || 0) + 1; chapters.push(c); c.secs.forEach((x, i) => { x.m = i + 1; x.id = `s${c.n}-${x.m}`; if (x.tid) topicLoc[x.tid] = [c.n, x.id]; }); return c.n; };
const byGroup = (arr, g) => arr.filter((x) => x.group === g);
const topicSec = (t) => ({ tid: t.id, title: t.title, sub: t.subtitle, html: t.html });
const groups = [];
for (const [tt, tag, gs] of PLAN) {
  const ns = [];
  for (const [g, icon] of gs) ns.push(addChap({ title: g, icon, tag, blurb: BLURB[g], secs: byGroup(W.THEORY, g).map(topicSec) }, 'theory'));
  groups.push({ t: tt, ns, tag });
}
const cheatNs = CHEAT_GROUPS.map(([g, icon, nm]) => addChap({ title: nm, icon, tag: 'orange', blurb: 'Scenario-to-code lookups for ' + nm + '. The basics live in the theory chapters.', secs: byGroup(W.CHEAT, g).map(topicSec) }, 'cheat'));
const codeGroups = [['📂 Index', ['Code · Index']], ['📝 Weekly code', ['Code · Week 1 HTML & JS', 'Code · Week 2 CSS', 'Code · Week 3 Bootstrap', 'Code · Week 4 Vue basics', 'Code · Week 5 Lists & Axios', 'Code · Week 6 Components', 'Code · Week 10 Testing', 'Code · Week 11 Pinia & routing']], ['📎 Appendix', ['Appendix']]];
const codeNs = [], codeGrp = [];
for (const [t, gl] of codeGroups) { const ns = gl.map((g) => addChap({ title: g.replace(/^Code · /, ''), icon: CODE.find((c) => c[0] === g)[1], tag: 'purple', blurb: BLURB[g], secs: byGroup(W.THEORY, g).map(topicSec) }, 'code')); codeNs.push(...ns); codeGrp.push({ t, ns, tag: 'purple' }); }

// ---- code clean-up: tabs to two spaces, trim blank edges, collapse blank runs, drop the common indent (whitespace only)
function tidy(escaped) {
  let t = escaped.replace(/\r/g, '').replace(/\t/g, '  ').replace(/[ ]+$/gm, '').replace(/^\n+|\n+$/g, '').replace(/\n{3,}/g, '\n\n');
  t = t.replace(/(&lt;(?:script|template|style)[^\n]*&gt;)\n\n+/g, '$1\n').replace(/\n\n+(&lt;\/(?:script|template|style)&gt;)/g, '\n$1');
  const ind = t.split('\n').filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const m = ind.length ? Math.min(...ind) : 0;
  if (m > 0) t = t.split('\n').map((l) => l.slice(Math.min(m, l.match(/^ */)[0].length))).join('\n');
  return t;
}
const codeBox = (l, body, head) => '<div class="t-code' + (head ? ' filecode' : '') + '"' + (head && head.id ? ' id="' + head.id + '"' : '') + '><div class="t-code-header"><span>' + l + '</span>' + (head ? '<strong class="ft">' + head.title + '</strong><code class="fp">' + head.path + '</code>' : '') + '</div><div class="t-code-body" tabindex="0">' + tidy(body) + '</div></div>';

// ---- html transforms
const CALLOUT = { tip: 'success', warning: 'warn', mistake: 'danger', gap: 'info', fix: 'info' };
// "§7.3" style numbers belong to the old standalone page: say the topic instead (README: write the title, never a number)
const TITLE_OF = {}; W.THEORY.forEach((t) => { TITLE_OF[t.id] = t.title; });
const CHAP_OF = { 3: 'JavaScript', 5: 'CSS', 6: 'Bootstrap', 7: 'Vue', 8: 'Axios', 9: 'Exam Practice', 10: 'Axios', 13: 'Setup', 14: 'Common Mistakes and Debugging', 15: 'Exam Practice' };
function fix(html) {
  let h = html;
  h = h.replace(/\bWk(\d+[a-c]?) slides\b/g, 'Week $1 Slides');
  h = h.replace(/ \(§13\)/g, '').replace(/jump to §14/g, 'jump to <a class="xl" onclick="go(\'th\',\'n97\')">Common Mistakes &amp; Debugging Gotchas</a>');
  // practice links are dropped (no practice yet); theory links become wiki links
  h = h.replace(/<p class="use">([\s\S]*?)<\/p>/g, (m, inner) => {
    const th = [...inner.matchAll(/<a class="xl" onclick="go\('th','([^']+)'\)">([\s\S]*?)<\/a>/g)];
    if (!th.length) return '';
    return m;
  });
  h = h.replace(/<a class="xl" onclick="go\('th','([^']+)'\)">([\s\S]*?)<\/a>/g, (m, id, text) => {
    const loc = topicLoc[id]; if (/^§[\d.]+$/.test(text.trim()) && TITLE_OF[id]) text = TITLE_OF[id];
    if (!loc) return text;
    return `<a class="wl" href="#${loc[1]}" data-n="${loc[0]}" data-id="${loc[1]}">${text}</a>`;
  });
  h = h.replace(/<a class="xl" onclick="go\('(?:pr|ch)','[^']*'\)">([\s\S]*?)<\/a>/g, '$1');
  // code blocks (the file heading before a block names the language)
  h = h.replace(/(<h4 class="file"([^>]*)>([\s\S]*?)<\/h4>)?\s*<pre class="code"><code([^>]*)>([\s\S]*?)<\/code><\/pre>/g, (m, h4, h4attr, h4in, attr, code) => {
    let head = null;
    if (h4) { const t = (h4in.match(/<span class="ftitle">([\s\S]*?)<\/span>/) || [])[1] || '', p = (h4in.match(/<code>([^<]*)<\/code>/) || [])[1] || ''; head = { id: (h4attr.match(/id="([^"]+)"/) || [])[1], title: t, path: p }; }
    return codeBox(/data-p/.test(attr) ? 'bash' : lang(code, head ? head.path : ''), code, head);
  });
  h = h.replace(/<pre class="code"><code>([\s\S]*?)<\/code><\/pre>/g, (m, code) => `<div class="t-code"><div class="t-code-header"><span>${lang(code, '')}</span></div><div class="t-code-body" tabindex="0">${code.replace(/\n+$/, '')}</div></div>`);
  h = h.replace(/<pre>([\s\S]*?)<\/pre>/g, (m, code) => codeBox(lang(code, ''), code.replace(/^<code>|<\/code>$/g, '')));
  // plain lists get the shared bulleted list style (a bare <ul> has no visible bullets in the guide)
  h = h.replace(/<ul>/g, '<ul class="t-rule-list">');
  // callouts and quotes
  h = h.replace(/<div class="callout ([a-z]+)">([\s\S]*?)<\/div>/g, (m, c, b) => `<div class="t-callout ${CALLOUT[c] || 'info'}">${b}</div>`);
  h = h.replace(/<blockquote>([\s\S]*?)<\/blockquote>/g, (m, b) => `<div class="t-callout ${/^\s*(<p>)?\s*💡/.test(b) ? 'success' : 'info'}">${b}</div>`);
  // tables
  h = h.replace(/<table>/g, '<div class="t-table-wrap" tabindex="0"><table class="t-mini-table">').replace(/<\/table>/g, '</table></div>');
  h = h.replace(/<details>/g, '<details class="wd">');
  h = mapText(h, (t) => t.replace(/Ex4.vue-style exercises/g, 'Week 4 Q13-style exercises').replace(/\bWk(\d+)\b/g, 'Week $1').replace(/Wk10a, 10b and 10c slides/g, 'Week 10 Slides').replace(/Wk10a slides/g, 'Week 10 Slides').replace(/^wk5 example$/g, 'Week 5 Q1–Q20 files'));
  h = linkUrls(h);
  h = mapText(h, (t) => t.replace(/\[(CSS Quiz[^\]<]*)\]/g, (m, tag) => '[<a class="ml" href="#mock5" data-mock="5">' + tag + '</a>]')); // CSS Quiz tags open Quiz 5
  const MOCK = { LT26: 11, TRIAL26: 12, LT24: 14 }; // lab-test file tags open that paper in Exam Practice (LT26 = real 2026 lab test, TRIAL26 = 2026 trial lab)
  // the tag may follow a Week link inside the brackets: [Week 4 Q7; LT26 q3.vue], [TRIAL26/LT24 scripts]
  h = mapText(h, (t) => t.replace(/\b(LT26|TRIAL26|LT24)\b(?: [\w.]+)?/g, (seg, k) => '<a class="ml" href="#mock' + MOCK[k] + '" data-mock="' + MOCK[k] + '">' + seg + '</a>'));
  h = h.replace(/ chapter \(§8\)/g, ' chapters').replace(/§(\d+)(?:\.\d+)?/g, (m, n) => CHAP_OF[n] || m);
  return h;
}

// ---- assemble lessons
// short overview shown at the top of each code archive chapter (replaces the "In this chapter" tiles)
const OVERVIEW = {
  'Week 1 HTML & JS': 'Five small pages: HTML tags and forms, semantic tags, a default select option, debugging with DevTools and a fetch() GET and POST. Each Q shows the slide question above its code, and <strong>Run &amp; edit</strong> under every page opens an editable copy with a live preview.',
  'Week 2 CSS': 'Thirty-one pages in the order of the lecture: the three ways to attach CSS, selectors and the cascade, text, colours and the box model, then tables, links, positioning, Flexbox and Grid. Use the dropdown to jump to a Q. <strong>Run &amp; edit</strong> under every page opens an editable copy with a live preview.',
  'Week 3 Bootstrap': 'Twenty-three pages, from the starter template and the 12-column grid to utilities, buttons, dropdowns, cards, carousels, forms, navs and navbars. The last few Qs combine them into a full page, and <strong>Run &amp; edit</strong> under every page opens an editable copy with a live preview. Bootstrap is built in, so it works offline.',
  'Week 4 Vue basics': 'The first Vue Qs: components, data binding, v-if, v-bind, v-model, class and style binding, then routing with a parameter and a redirect. The app shell at the end holds the menu, router and main files that every Q plugs into. These are multi-file Vue projects, so they cannot run on this page: read the source here and copy it into a Vite project to try it.',
  'Week 5 Lists & Axios': 'Event handling, computed properties and form binding, then v-for for lists and tables, and finally async/await with Axios GET, POST, PUT and DELETE against the Blog Service. The app shell at the end is shared by all of them. These are multi-file Vue projects, so they cannot run on this page: read the source here and copy it into a Vite project to try it.',
  'Week 6 Components': 'Splitting a page into components: props, slots, emitting events, global registration, localStorage and watchers, with the Blog Service reused in the exercises. The app shell at the end holds the menu, router and main files. These are multi-file Vue projects, so they cannot run on this page: read the source here and copy it into a Vite project to try it.',
  'Week 10 Testing': 'Five test projects: Vitest unit tests, component and integration tests for the student components, a test of emitted events, and two Playwright end-to-end tests. Each Q lists the source files next to their test files. Tests need Node and a test runner, so they cannot run on this page.',
  'Week 11 Pinia & routing': 'The MiniShop app built up in layers: a composable, the Express mock API, the Pinia stores, the app shell and views, then the exercise solutions. The last section extends it with an admin-only route. These are multi-file Vue projects, so they cannot run on this page: read the source here and copy it into a Vite project to try it.',
};
const lessons = chapters.map((c) => {
  const sec = (x) => `<div class="t-section reveal" id="${x.id}"><div aria-level="2" class="t-h2" role="heading"><span class="t-num">${c.dn}.${x.m}</span>${x.title}</div>${x.sub ? `<div class="sub">${x.sub}</div>` : ''}${fix(x.html)}</div>`;
  const plain = (t) => t.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
  const road = c.scope === 'code' ? (OVERVIEW[c.title] ? `<div class="t-callout info"><p>${OVERVIEW[c.title]}</p></div>` : '') : c.secs.length >= 3 ? `<div class="road"><div class="road-t">🗺️ In this chapter</div><div class="flow">${c.secs.map((x, i) => `${i ? '<i>→</i>' : ''}<span><b>${i + 1}</b>${plain(x.title).length > 46 ? esc(plain(x.title).slice(0, 44)) + '…' : x.title.replace(/<[^>]+>/g, '')}</span>`).join('')}</div></div>` : '';
  return { n: c.n, dn: c.dn, pick: c.scope === 'code' || undefined, title: c.title, tag: c.tag, icon: c.icon, goal: c.blurb, subtitle: c.blurb, html: `${road}${c.secs.map(sec).join('')}` };
});


// ---- Exam Practice: past lab papers, challenges, walkthrough, self-checks (tools/wad2/practice-src.json, from extract-practice.mjs)
const practiceMocks = [];
if (fs.existsSync('tools/wad2/practice-src.json')) {
  const PS = JSON.parse(fs.readFileSync('tools/wad2/practice-src.json', 'utf8'));
  const CATS = [
    ['Past lab papers', '📄', /^Past paper · /, (g) => g.replace(/^Past paper · /, ''), 'A real lab test, part by part: the question, the marks, the model answer and the traps. Attempt each part under exam rules before opening the answer.'],
    ['Challenges', '🧩', /^Challenge /, (g) => g, 'A guided build in stages. Read the brief, try each stage yourself, then compare with the stage notes and the final file.'],
    ['Walkthrough', '🛠️', /^Walkthrough/, (g) => g.replace(/^Walkthrough · /, ''), 'One small app built end to end, so you see how CSS, Vue and Axios fit together.'],
    ['Self-check questions', '✅', /^Self-check · /, (g) => g.replace(/^Self-check · /, ''), 'Short exam-style questions. Answer in your head or on paper, then open the answer.'],
  ];
  const relOf = (pid) => { // theory / cheat-sheet pages linked from the past-paper question index (EX)
    const seen = new Set(), out = [];
    for (const e of PS.EX.filter((x) => x.p === pid)) for (const [k, id, label] of e.s) { if (k !== 'th' || seen.has(id) || !topicLoc[id]) continue; seen.add(id); const loc = topicLoc[id]; out.push('<a class="wl" href="#' + loc[1] + '" data-n="' + loc[0] + '" data-id="' + loc[1] + '">' + esc((W.THEORY.find((t) => t.id === id) || {}).title || label.replace(/^Theory /, '')) + '</a>'); }
    return out.length ? '<p class="use">Related theory: ' + out.join(' · ') + '</p>' : '';
  };
  let pn = 10;
  for (const [grp, ico, re, short, sub] of CATS) {
    const names = [...new Set(PS.PRACTICE.map((x) => x.group).filter((g) => re.test(g)))];
    for (const g of names) {
      const items = PS.PRACTICE.filter((x) => x.group === g);
      const html = items.map((x, i) => '<div class="t-section reveal"><div class="t-h2">' + (/^Q\d/.test(x.title) ? '' : '<span class="t-num">' + (i + 1) + '</span>') + x.title + '</div>' + (x.subtitle ? '<div class="sub">' + x.subtitle + '</div>' : '') + fix(x.html) + relOf(x.id) + '</div>').join('');
      const lab = grp === 'Past lab papers';
      practiceMocks.push({ n: ++pn, title: short(g), grp, ico, sub, count: items.length, meta: '📚 ' + items.length + (items.length === 1 ? ' part' : ' parts') + (grp === 'Self-check questions' ? ' · open each answer after you have tried it' : ' · model answers are shown, so cover them and try first'), html: lab ? hideAnswers(html) : html, ...(lab && { meta: LAB_META(items.length) }) });
    }
  }
}

const D = { fill: {}, ice: '', hard: {}, lessons, groups, quiz: {}, cards: [], selfq: '', exam: { mcq: [], wr: [] },
  tabs: [
    { key: 'cheat', ico: '📌', label: 'Cheat', x: ' sheets', ns: cheatNs, groups: [{ t: '⚡ Scenario lookups', ns: cheatNs, tag: 'orange' }] },
    { key: 'code', ico: '📦', label: 'Code', x: ' archive', ns: codeNs, groups: codeGrp },
  ] };
fs.mkdirSync(out, { recursive: true });
if (fs.existsSync('tools/wad2/mocks.json')) D.mocks = [...(fs.existsSync('tools/wad2/samples.json') ? JSON.parse(fs.readFileSync('tools/wad2/samples.json', 'utf8')) : []), ...practiceMocks, ...JSON.parse(fs.readFileSync('tools/wad2/mocks.json', 'utf8'))]; // Exam Practice tab: node tools/wad2/quizzes.mjs
fs.writeFileSync(out + '/data.json', JSON.stringify(D));
fs.writeFileSync(out + '/style.css', fs.readFileSync('tools/newcourse/exr.css', 'utf8') + '\n' + fs.readFileSync('tools/wad2/wad2.css', 'utf8')); // shared rules live in src/course/guide-base.css
console.log('wad2 chapters', lessons.length, 'theory', dnCount.theory, 'cheat', dnCount.cheat, 'code', dnCount.code, 'html KB', Math.round(lessons.reduce((a, l) => a + l.html.length, 0) / 1024));
