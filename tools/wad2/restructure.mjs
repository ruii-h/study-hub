// Run after build.mjs (safe to re-run). The user's layout for IS216:
//  - self-check questions sit inside Theory, under the section they test (not in Exam Practice)
//  - no blog walkthrough, no Definitions tab
//  - the CSS and Bootstrap lookups become one Theory chapter just before Debugging & mistakes
//  - the quiz group is called "Quizzes"
import fs from 'node:fs';

const file = 'src/courses/wad2/data.json';
const D = JSON.parse(fs.readFileSync(file, 'utf8'));

// ---- where each question goes: question number -> Theory section id (13 and 14 are backend: out of syllabus, dropped)
const AT = {
  1: 's3-5', 20: 's3-5', 2: 's3-6', 5: 's3-6', 21: 's3-6', 36: 's3-6',
  3: 's4-3', 8: 's4-3', 22: 's4-3', 4: 's4-1', 23: 's4-1', 7: 's4-2', 6: 's5-1',
  9: 's6-3', 10: 's6-3', 24: 's6-3', 25: 's7-1', 35: 's7-4',
  16: 's8-1', 26: 's8-4', 27: 's9-2', 12: 's9-6', 28: 's9-6', 11: 's10-1',
  17: 's11-1', 18: 's11-1', 19: 's11-1', 29: 's11-1',
  32: 's12-2', 33: 's12-4', 30: 's12-5', 34: 's13-3', 15: 's13-4', 31: 's13-4',
};

const self = (D.mocks || []).filter((m) => m.grp === 'Self-check questions');
if (self.length) {
  const found = {};
  const closeOff = (h) => h.replace(/<p class="use">[\s\S]*?<\/p>/g, '').trim().replace(/<\/div>$/, '');
  for (const m of self) {
    for (const part of m.html.split(/(?=<div class="t-section)/)) {
      const own = /class="t-h2">Q(\d+)/.exec(part);
      if (own) { found[own[1]] = closeOff(part.slice(part.indexOf('</div>', own.index) + 6)); continue; }
      for (const chunk of part.split(/(?=<p><strong>Q\d+)/)) {
        const q = /^<p><strong>Q(\d+)(?: \([^)]*\))?\.\s*/.exec(chunk); if (!q) continue;
        const cut = chunk.indexOf('<div class="t-callout info">'); if (cut < 0) throw new Error('no answer for Q' + q[1]);
        const ask = chunk.slice(0, cut).replace(q[0], '<p><strong>').replace(/<\/?strong>/g, '').replace(/\s*\n\s*(?=[a-d]\) )/g, '<br>').replace(/ {2,}(?=[b-d]\) )/g, '<br>').trim();
        const end = chunk.indexOf('</div>', cut);
        const ans = chunk.slice(cut + '<div class="t-callout info">'.length, end).trim().replace(/<strong>Answer:\s*/, '<strong>');
        found[q[1]] = `<div class="t-callout info"><strong>Question.</strong> ${ask.replace(/^<p>|<\/p>$/g, '')}</div><details class="wd"><summary>Answer</summary>${ans}</details>`;
      }
    }
  }
  const bySec = {};
  for (const [q, sec] of Object.entries(AT)) { if (!found[q]) throw new Error('question not found: Q' + q); (bySec[sec] ||= []).push(found[q]); }
  for (const [sec, qs] of Object.entries(bySec)) {
    const mark = `" id="${sec}">`; // the section itself, not a data-id link to it
    const l = D.lessons.find((x) => x.html.includes(mark)); if (!l) throw new Error('no section ' + sec);
    const at = l.html.indexOf(mark), next = l.html.indexOf('<div class="t-section', at);
    const end = l.html.lastIndexOf('</div>', next < 0 ? l.html.length : next);
    l.html = l.html.slice(0, end) + `<h3 class="t-h3">Check yourself</h3>${qs.join('').replaceAll('<div class="t-callout info"><strong>Question.</strong>', '<div class="cq"><strong>Question.</strong>')}` + l.html.slice(end);
  }
  console.log('questions moved into theory:', Object.keys(AT).length);
}

D.mocks = (D.mocks || []).filter((m) => m.grp !== 'Self-check questions' && m.grp !== 'Walkthrough');
for (const m of D.mocks) if (m.grp === 'Past Quizzes') m.grp = 'Quizzes';

// ---- one "when to use what" chapter from the CSS and Bootstrap lookups; the rest of that tab goes
const cheat = (D.tabs || []).find((t) => t.key === 'cheat');
if (cheat) {
  const L = (t) => D.lessons.find((l) => l.title === t && cheat.ns.includes(l.n));
  const css = L('CSS'), bs = L('Bootstrap'), debug = D.lessons.find((l) => l.title === 'Debugging & mistakes');
  if (!css || !bs || !debug) throw new Error('expected CSS, Bootstrap and Debugging chapters');
  const dn = debug.dn;
  const secs = [['CSS', css], ['Bootstrap', bs]].flatMap(([who, l]) => l.html.split(/(?=<div class="t-section)/).slice(1).map((h) => [who, h]));
  const names = [];
  const html = secs.map(([who, h], i) => h.replace(/(<span class="t-num">)[^<]*(<\/span>)([\s\S]*?)(<\/div>)/, (m, a, b, title, c) => {
    const name = `${who}: ${title}`; names.push(name);
    return `${a}${dn}.${i + 1}${b}${name}${c}`;
  })).join('');
  const road = `<div class="road"><div class="road-t">🗺️ In this chapter</div><div class="flow">${names.map((n, i) => `${i ? '<i>→</i>' : ''}<span><b>${i + 1}</b>${n}</span>`).join('')}</div></div>`;
  const goal = 'Look up the situation, take the CSS property or Bootstrap class.';
  const chooser = { ...css, dn, title: 'CSS & Bootstrap: when to use what', tag: 'yellow', icon: '🧭', goal, subtitle: goal, html: road + html };
  D.lessons = D.lessons.filter((l) => !cheat.ns.includes(l.n));
  for (const l of D.lessons) if (l.dn >= dn && D.groups.some((g) => g.ns.includes(l.n))) l.dn += 1;
  D.lessons.splice(D.lessons.indexOf(debug), 0, chooser);
  const g = D.groups.find((x) => x.ns.includes(debug.n));
  g.ns.splice(g.ns.indexOf(debug.n), 0, chooser.n);
  // section numbers inside the chapters that moved down by one
  for (const l of D.lessons) if (g.ns.includes(l.n) && l !== chooser) l.html = l.html.replace(/(<span class="t-num">)\d+\./g, `$1${l.dn}.`);
  D.tabs = D.tabs.filter((t) => t !== cheat);
  console.log('chooser chapter', chooser.n, 'shown as', dn, 'with', names.length, 'sections');
}

// the About section says the same as about.mjs
for (const l of D.lessons) {
  l.html = l.html.replace('How the four tabs', 'How the three tabs')
    .replace(/has the past lab papers, challenges, a blog walkthrough and self-check questions\./, 'has the sample finals, past lab papers, challenges and quizzes. Short “Check yourself” questions sit under the Theory sections they test.')
    .replace(/<li><strong>Definitions<\/strong>[\s\S]*?<\/li>\n?/, '').replace('Those are your four Definitions topics, and Exam Practice', 'Exam Practice');
}
// chapter 1 is about HTML: drop "About these notes", the glossary and the exam overview that opened it
const html1 = D.lessons.find((l) => l.html.includes('" id="s1-1">'));
if (html1) {
  const parts = html1.html.split(/(?=<div class="t-section)/).slice(1).filter((p) => !/^<div class="t-section[^"]*" id="s1-[123]">/.test(p));
  const names = [];
  const body = parts.map((p, i) => p.replace(/(<span class="t-num">)[^<]*(<\/span>)([\s\S]*?)(<\/div>)/, (m, a, b, title, c) => { names.push(title); return `${a}1.${i + 1}${b}${title}${c}`; })).join('');
  const road = `<div class="road"><div class="road-t">🗺️ In this chapter</div><div class="flow">${names.map((n, i) => `${i ? '<i>→</i>' : ''}<span><b>${i + 1}</b>${n}</span>`).join('')}</div></div>`;
  html1.html = road + body;
  html1.goal = html1.subtitle = 'The full stack, then HTML tags, inputs and meta tags.';
}
fs.writeFileSync(file, JSON.stringify(D));
