// "Sample finals" group of the WAD2 Exam Practice tab: Sample Exam Set A, Set B (errata applied) and the Practice Final.
// Re-runnable: node tools/wad2/samples.mjs   (writes tools/wad2/samples.json, which build.mjs also reads)
import fs from 'fs';
import { esc, inl, written } from '../bpas-exam/lib.mjs';
import { setA } from './samples-a.mjs';
import { setB } from './samples-b.mjs';
import { setP } from './samples-p.mjs';

const L = 'ABCDEFGHIJ';
export const p = (s) => `<p>${inl(s)}</p>`;
export const code = (c, lang = 'vue') => `<div class="t-code"><div class="t-code-header"><span>${lang}</span></div><div class="t-code-body" tabindex="0">${esc(c.trim())}</div></div>`;
export const fig = (f, alt) => {
  const mime = f.endsWith('.jpg') ? 'image/jpeg' : 'image/png';
  return `<img src="data:${mime};base64,${fs.readFileSync('tools/wad2/sample-figs/' + f).toString('base64')}" alt="${esc(alt)}" loading="lazy" style="display:block;max-width:100%;height:auto;margin:6px 0;border:1px solid #ccc;border-radius:4px;background:#fff">`;
};
/** option body: a string is inline markup; {code} is a code block; {html} is used as is */
const opt = (o) => (typeof o === 'string' ? `<span class="ol">${inl(o)}</span>` : o.code ? `<pre class="oc">${esc(o.code)}</pre>` : `<span class="ol">${o.html}</span>`);

function card(set, q) {
  const chip = `${set} · Q${q.n}`;
  if (!q.o) return written(chip, q.t, q.q, q.a);
  const ci = q.ans.split('').map((c) => L.indexOf(c));
  const multi = q.multi ?? ci.length > 1;
  const opts = q.o.map((o, i) => `<div class="mcq-o"><label class="eo"><input type="checkbox"><i>${L[i]}.</i><span class="ob">${opt(o)}</span></label></div>`).join('');
  const body = `<div class="mcq" data-ans="${ci.join(',')}" data-multi="${multi ? 1 : 0}">${q.q}<div class="qh"><span class="ms">${multi ? 'SELECT ALL THAT APPLY' : 'CHOOSE THE BEST ANSWER'}</span></div><div role="group" aria-label="Answer options">${opts}</div>`
    + `<div class="row"><button type="button" class="btn mcq-check" disabled>Check answer</button></div>`
    + `<div class="verdict mcq-verdict" hidden><div class="mcq-head"></div><div class="mcq-expl">${inl(q.e)}</div><div class="row"><button type="button" class="btn ghost mcq-retry">↺ Try again</button></div></div></div>`;
  return `<div class="exr reveal"><div class="exr-head"><span class="cf-tag">${esc(chip)}</span><h4>${inl(q.t)}</h4></div><div class="exr-q"><div>${body}</div></div></div>`;
}

const brief = ([t, body]) => `<div class="exr reveal"><div class="exr-head"><span class="cf-tag">Read first</span><h4>${inl(t)}</h4></div><div class="exr-q"><div>${body}</div></div></div>`;

let sec = 0;
const section = (title, cards) => `<div class="t-section" id="sx${sec++}" data-gen="1"><div role="heading" aria-level="2" class="t-h2">${inl(title)}</div>${cards.join('')}</div>`;

const h = { p, code, fig };
const mocks = [setA(h), setB(h), setP(h)].map((s, i) => {
  const closed = s.closed.map((q, k) => card(s.chip, { n: k + 1, ...q }));
  // q.ctx = [heading, html]: the section brief (app, files, shared code), shown once before its first part
  const open = s.open.map((q) => (q.ctx ? brief(q.ctx) : '') + written(`${s.chip} · ${q.chip}`, q.t, q.q, q.a));
  const html = (s.intro ? `<div class="warnbox">${inl(s.intro)}</div>` : '')
    + section('Close-ended (2 marks each)', closed) + section('Open-ended (type your answer, then compare)', open);
  return { n: 31 + i, title: s.title, grp: 'Sample finals', ico: '🎓', sub: s.sub, count: closed.length + open.length, meta: s.meta, html };
});

fs.writeFileSync('tools/wad2/samples.json', JSON.stringify(mocks));
const dp = 'src/courses/wad2/data.json', D = JSON.parse(fs.readFileSync(dp, 'utf8'));
D.mocks = [...mocks, ...(D.mocks || []).filter((m) => m.grp !== 'Sample finals')];
fs.writeFileSync(dp, JSON.stringify(D));
console.log(mocks.map((m) => `${m.n}. ${m.title}: ${m.count} cards, ${(m.html.length / 1024).toFixed(0)} KB`).join('\n'));
