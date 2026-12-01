// Builds D.mocks (the "Exam Practice" tab) of src/courses/wad2/data.json from tools/wad2/quizzes-src.md (Quizzes 1-4 with answers and explanations).
// Re-runnable: node tools/wad2/quizzes.mjs   (tools/wad2/build.mjs also keeps tools/wad2/mocks.json when it regenerates data.json)
import fs from 'fs';
import { esc, inl, table, written, section } from '../bpas-exam/lib.mjs';

const src = fs.readFileSync('tools/wad2/quizzes-src.md', 'utf8').replace(/\r/g, '').split('\n');

const isF = (l) => /^(- (✅|❌) )?```/.test(l.trim());
// ---- 1. drop the legend / horizontal rules (outside code fences) and split into quizzes and questions
const lines = []; let fence = false;
for (const l of src) { if (isF(l)) fence = !fence; if (!fence && /^---+$/.test(l.trim())) continue; lines.push(l); }
const quizzes = []; fence = false;
for (const l of lines) {
  if (isF(l)) fence = !fence;
  let m;
  if (!fence && (m = /^# QUIZ (\d+) – (.*)$/.exec(l))) quizzes.push({ n: +m[1], name: m[2].trim(), qs: [] });
  else if (!fence && (m = /^## Q(\d+)\s*(.*)$/.exec(l)) && quizzes.length) quizzes.at(-1).qs.push({ n: +m[1], head: m[2], body: [] });
  else if (quizzes.length && quizzes.at(-1).qs.length) quizzes.at(-1).qs.at(-1).body.push(l);
}

// ---- 2. markdown subset -> HTML
const codeBlock = (lang, code) => `<div class="t-code"><div class="t-code-header"><span>${esc(lang || 'text')}</span></div><div class="t-code-body" tabindex="0">${esc(code)}</div></div>`;
const unindent = (l, n) => l.replace(new RegExp('^ {0,' + n + '}'), '');
function blocks(ls) {
  const out = []; let para = []; let i = 0;
  const flush = () => { if (para.length) out.push(`<p>${para.map(inl).join('<br>')}</p>`); para = []; };
  while (i < ls.length) {
    const line = ls[i], t = line.trim();
    if (t.startsWith('```')) {
      flush(); const ind = line.length - line.trimStart().length, lang = t.slice(3).trim(), code = []; i++;
      while (i < ls.length && ls[i].trim() !== '```') code.push(unindent(ls[i++], ind)); i++;
      out.push(codeBlock(lang, code.join('\n').replace(/\s+$/, ''))); continue;
    }
    if (t.startsWith('|')) {
      flush(); const rows = [];
      while (i < ls.length && ls[i].trim().startsWith('|')) rows.push(ls[i++].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
      out.push(table(rows[0], rows.slice(2))); continue;
    }
    let m;
    if ((m = /^\s*(\d+)\.\s+(.*)$/.exec(line))) {
      flush(); const start = +m[1], items = [];
      while (i < ls.length && (m = /^\s*\d+\.\s+(.*)$/.exec(ls[i]))) { items.push(m[1]); i++; }
      out.push(`<ol start="${start}">${items.map((x) => `<li>${inl(x)}</li>`).join('')}</ol>`); continue;
    }
    if (/^\s*- /.test(line)) { flush(); const items = []; while (i < ls.length && /^\s*- /.test(ls[i])) items.push(ls[i++].replace(/^\s*- /, '')); out.push(`<ul>${items.map((x) => `<li>${inl(x)}</li>`).join('')}</ul>`); continue; }
    if (t.startsWith('>')) { flush(); const q = []; while (i < ls.length && ls[i].trim().startsWith('>')) q.push(ls[i++].trim().replace(/^>\s?/, '')); out.push(`<blockquote>${q.map(inl).join('<br>')}</blockquote>`); continue; }
    if (!t) { flush(); i++; continue; }
    para.push(t); i++;
  }
  flush(); return out.join('');
}

// ---- 3. cards
const L = 'ABCDEFGHIJKL';
function mcqCard(chip, title, stem, opts, expl) {
  const ci = opts.map((o, i) => (o.ok ? i : -1)).filter((i) => i >= 0), multi = ci.length > 1;
  const html = opts.map((o, i) => `<div class="mcq-o"><label class="eo"><input type="checkbox"><i>${L[i]}.</i><span class="ob">${o.html}</span></label>${o.why ? `<div class="why ${o.ok ? 'wy' : 'wn'}" hidden><b>${o.ok ? 'Why this is right' : 'Why this is wrong'}:</b> ${inl(o.why)}</div>` : ''}</div>`).join('');
  const body = `<div class="mcq" data-ans="${ci.join(',')}" data-multi="${multi ? 1 : 0}">${stem}<div class="qh"><span class="ms">${multi ? 'SELECT ALL THAT APPLY' : 'CHOOSE THE BEST ANSWER'}</span></div><div role="group" aria-label="Answer options">${html}</div>`
    + `<div class="row"><button type="button" class="btn mcq-check" disabled>Check answer</button></div>`
    + `<div class="verdict mcq-verdict" hidden><div class="mcq-head"></div><div class="mcq-expl">${expl}</div><div class="row"><button type="button" class="btn ghost mcq-retry">↺ Try again</button></div></div></div>`;
  return `<div class="exr reveal"><div class="exr-head"><span class="cf-tag">${esc(chip)}</span><h4>${inl(title)}</h4></div><div class="exr-q"><div>${body}</div></div></div>`;
}
/** matching: items from the answer table become dropdown rows; the options come from the numbered list in the stem (or just 1..n) */
function matchCard(chip, title, stemLines, stem, ansLines, expl0) {
  const labels = {}; stemLines.forEach((l) => { const m = /^\s*(\d+)\.\s+(.*)$/.exec(l); if (m) labels[+m[1]] = plain(m[2]); });
  const tb = []; let i = 0; while (i < ansLines.length && ansLines[i].trim().startsWith('|')) tb.push(ansLines[i++].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
  const rows = tb.slice(2).map(([item, a, why]) => ({ item, n: +/\d+/.exec(a)[0], a: plain(a), why }));
  const max = Math.max(...rows.map((r) => r.n), ...Object.keys(labels).map(Number));
  const opts = Array.from({ length: max }, (_, k) => `<option value="${k + 1}">${k + 1}${labels[k + 1] ? ' · ' + esc(labels[k + 1]) : ''}</option>`).join('');
  const html = rows.map((r) => `<div class="mrow"><div class="mq">${inl(r.item)}</div><select aria-label="Your match for: ${esc(plain(r.item))}"><option value="">Choose…</option>${opts}</select><div class="why wy" hidden><b>Answer: ${esc(r.a)}.</b> ${inl(r.why || '')}</div></div>`).join('');
  const body = `<div class="match" data-ans="${rows.map((r) => r.n).join(',')}">${stem}${html}<div class="row"><button type="button" class="btn match-check" disabled>Check answers</button></div><div class="verdict match-verdict" hidden><div class="mcq-head"></div><div class="mcq-expl">${expl0}</div><div class="row"><button type="button" class="btn ghost match-retry">↺ Try again</button></div></div></div>`;
  return `<div class="exr reveal"><div class="exr-head"><span class="cf-tag">${esc(chip)}</span><h4>${inl(title)}</h4></div><div class="exr-q"><div>${body}</div></div></div>`;
}
const plain = (md) => md.replace(/`/g, '').replace(/\*+/g, '').trim();
const titleOf = (n, body) => { const t = body.find((l) => l.trim() && !l.trim().startsWith('```') && !l.trim().startsWith('|') && !l.trim().startsWith('*(') ) || ''; const s = plain(t).replace(/\s+/g, ' '); return `Q${n} · ${s.length > 62 ? s.slice(0, 60).replace(/\s+\S*$/, '') + '…' : s}`; };

const ANS = [/^\*\*Answer/, /^(ANSWERS?|Answers?):?\s*$/, /^- \(?[a-f][.)]?\)? \*\*/, /^- Answer for blank/, /^- \w+: \*\*/, /^\|.*\bAnswer\b.*\|/];
let bad = 0;
function question(qz, q) {
  const chip = `QUIZ ${qz.n} · Q${q.n}${/point/.test(q.head) ? ' · ' + q.head.replace(/[*()]/g, '').trim().toUpperCase() : ''}`;
  const body = q.body, title = titleOf(q.n, body);
  // a fenced block must not be mistaken for answer markers
  const fenceAt = []; let f = false; body.forEach((l, i) => { fenceAt[i] = f; if (isF(l)) f = !f; }); // true = this line starts inside a code fence
  const optIdx = body.map((l, i) => (!fenceAt[i] && /^- (✅|❌) /.test(l) ? i : -1)).filter((i) => i >= 0);
  if (optIdx.length) {
    const stem = blocks(body.slice(0, optIdx[0]));
    const opts = []; let tail = [];
    optIdx.forEach((s, k) => {
      let e = k + 1 < optIdx.length ? optIdx[k + 1] : body.length;
      if (k + 1 === optIdx.length) { // the last option stops at the first blank line outside a code fence
        let ff = false; for (let j = s; j < body.length; j++) { if (isF(body[j])) ff = !ff; if (!ff && !body[j].trim() && j > s) { e = j; break; } }
        tail = body.slice(e);
      }
      const first = body[s].replace(/^- (✅|❌) /, ''), ok = body[s].startsWith('- ✅');
      let ls = [first, ...body.slice(s + 1, e).map((l) => unindent(l, 2))];
      let wi = ls.findIndex((l, j) => j > 0 && /^\*\*(Right|Wrong|Valid)\.?\*\*/.test(l.trim()) || (j > 0 && /^\*\*(Right|Wrong|Valid)\b/.test(l.trim())));
      let why = '';
      if (wi >= 0) { why = ls.slice(wi).join(' ').replace(/^\*\*(Right|Wrong|Valid)\.?\*\*\s*/, '').trim(); ls = ls.slice(0, wi); }
      else if (!first.includes('```') && /^\*\*(Right|Wrong|Valid)/.test(ls.at(-1)?.trim() || '')) { /* unreachable */ }
      // single-line options: inline text; options with code: text + code blocks
      const h = ls.some((l) => l.trim().startsWith('```')) || ls.length > 1 ? optBlocks(ls) : `<span class="ol">${inl(ls[0])}</span>`;
      opts.push({ html: h, ok, why });
    });
    const expl = blocks(tail).replace(/<p><b>Explanation:<\/b>\s*/, '<p>').replace(/<p><b>Feedback \(from quiz\):<\/b>\s*/, '<p><b>Feedback:</b> ');
    return mcqCard(chip, title, stem, opts, expl);
  }
  // written / fill-in / matching: stem, then everything from the first answer marker is behind "Show answer"
  let a = body.findIndex((l, i) => !fenceAt[i] && ANS.some((r) => r.test(l.trim())));
  if (a < 0) { console.warn('no answer marker: quiz', qz.n, 'Q' + q.n); bad++; a = body.length; }
  let ans = body.slice(a); if (/^(ANSWERS?|Answers?):?\s*$/.test((ans[0] || '').trim())) ans = ans.slice(1);
  if ((ans[0] || '').trim().startsWith('|') && /Answer/.test(ans[0])) { // matching table -> interactive dropdowns
    let k = 0; while (k < ans.length && ans[k].trim().startsWith('|')) k++;
    return matchCard(chip, title, body.slice(0, a), blocks(body.slice(0, a)), ans.slice(0, k), blocks(ans.slice(k)));
  }
  return written(chip, title, blocks(body.slice(0, a)), blocks(ans));
}
// option body = text lines (inline) and fenced code (a <pre>)
function optBlocks(ls) {
  const out = []; let i = 0;
  while (i < ls.length) {
    const t = ls[i].trim();
    if (t.startsWith('```')) { const code = []; i++; while (i < ls.length && ls[i].trim() !== '```') code.push(ls[i++]); i++; out.push(`<pre class="oc">${esc(code.join('\n'))}</pre>`); }
    else { if (t) out.push(`<span class="ol">${inl(t)}</span>`); i++; }
  }
  return out.join('');
}

const SUB = { 5: 'Week 2 Kahoot: specificity, box model, fr, positioning, flexbox, grid, Bootstrap', 1: 'CSS selectors, box model, flexbox, grid and Bootstrap', 2: 'Vue basics, directives, JSON, Axios and Express queries', 3: 'Computed, forms, props, emits, slots and testing with Vitest', 4: 'Vue Router, Pinia state management and Playwright end-to-end tests' };
const mocks = quizzes.map((qz) => {
  const cards = qz.qs.map((q) => question(qz, q));
  return { n: qz.n, title: `Quiz ${qz.n} · ${qz.name.replace(/^\S+ – /, '')}`, grp: 'Past Quizzes', ico: '📝', sub: SUB[qz.n], count: cards.length, html: section(`Quiz ${qz.n}: ${qz.name}`, cards) };
});
fs.writeFileSync('tools/wad2/mocks.json', JSON.stringify(mocks));
const dp = 'src/courses/wad2/data.json', D = JSON.parse(fs.readFileSync(dp, 'utf8')); D.mocks = [...(D.mocks || []).filter((m) => m.n > 10), ...mocks]; fs.writeFileSync(dp, JSON.stringify(D));
console.log(mocks.map((m) => `${m.n}. ${m.title}: ${m.count} questions, ${(m.html.length / 1024).toFixed(0)} KB`).join('\n'), bad ? `\n${bad} questions without an answer marker` : '');
