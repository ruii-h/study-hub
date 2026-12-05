// IS1704 "Past Year Papers": puts the typed paper questions and answers (text.md) into the past-exam questions of
// data.json and adds the questions the first version did not have (AY2019-20 T2, 2020-21 Q7, 2024-25 Q16-18).
// Only true diagrams stay as images (public/papers/ctp). Re-runnable. Run again after tools/newcourse/build.mjs ctp:
//   node tools/newcourse/ctp/papers/past-papers.mjs
import fs from 'node:fs';

const FILE = 'src/courses/ctp/data.json';
const raw = fs.readFileSync(FILE, 'utf8');
const D = JSON.parse(raw);

// ---------- text.md -> html ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s)
  .split(/(`[^`]*`)/)
  .map((p) => (p.startsWith('`') ? `<code>${p.slice(1, -1)}</code>` : p.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')))
  .join('')
  .replace(/\*\*([^*]*<code>[^*]*)\*\*/g, '<b>$1</b>');
const code = (lang, body) => `<div class="t-code"><div class="t-code-header"><span>${lang === 'text' ? 'output' : lang}</span></div><div class="t-code-body" tabindex="0">${esc(body)}</div></div>`;
const cells = (l) => l.replace(/^\|/, '').replace(/\|\s*$/, '').split(/\s\|\s|\s\|(?=\s*$)/).map((c) => c.trim());
const table = (lines) => {
  const [head, ...rows] = lines.map(cells);
  const label = (i) => head[i].replace(/[`*]/g, '').replace(/"/g, '&quot;');
  // .ptable: one card per row on phones, each value under its column name (course-extra.css)
  return `<div class="t-table-wrap ptable"><table class="t-mini-table"><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (c ? `<td data-h="${label(i)}">${inline(c)}</td>` : '<td></td>')).join('')}</tr>`).join('')}</tbody></table></div>`;
};
const html = (md) => {
  const lines = md.split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l.startsWith('```')) {
      const body = [];
      while (++i < lines.length && !lines[i].startsWith('```')) body.push(lines[i]);
      out.push(code(l.slice(3) || 'text', body.join('\n')));
    } else if (l.startsWith('|') || l.startsWith('- ')) {
      const group = [l];
      while (lines[i + 1]?.startsWith(l[0])) group.push(lines[++i]);
      out.push(l[0] === '|' ? table(group) : `<ul>${group.map((x) => `<li>${inline(x.slice(2))}</li>`).join('')}</ul>`);
    } else if (l.startsWith('![')) {
      const [, alt, src] = /!\[(.*)\]\((.*)\)/.exec(l);
      out.push(`<img class="paper" src="${src}" alt="${alt} Tap to enlarge." loading="lazy">`);
    } else if (l.trim()) out.push(`<p>${inline(l)}</p>`);
  }
  return out.join('');
};
const T = {};
for (const part of fs.readFileSync(new URL('./text.md', import.meta.url), 'utf8').replace(/\r/g, '').split(/^=== /m).slice(1)) {
  const nl = part.indexOf('\n');
  T[part.slice(0, nl).trim()] = html(part.slice(nl + 1).trim());
}
const text = (k) => { if (!T[k]) throw new Error('no text for ' + k); return T[k]; };

// ---------- AY2019-20 T2: multiple choice ----------
const mono = (s) => `<span style="white-space:pre-wrap;font-family:ui-monospace,Consolas,monospace">${s}</span>`;
const impl = ['I only', 'II only', 'III only', 'I and III only', 'None of I, II or III is correct'];
const mcq19 = [
  [1, ['_I$111_I$_awesome', 'IS111-G1', '111class', 'my_111_module'].map(mono).concat('All of the above'), 'D', 'Names cannot contain <code>$</code> or <code>-</code> and cannot start with a digit, so only <code>my_111_module</code> is valid.'],
  [5, ['2 &lt; 4', 'i - 1 &gt; 4', '2 &gt;= 4', 'i &lt; 2', 'i &gt;= 4'].map(mono), 'E', '<code>range(2, 4, 1)</code> produces 2 and 3. The loop stops when the next value would not be below 4, which is <code>i &gt;= 4</code>.'],
  [6, [mono('a + b'), mono('a[0] + b[0]'), mono('a.extend(b[0])'), 'None of the above'], 'A', '<code>a + b</code> always joins two lists. <code>a[0] + b[0]</code> fails for mixed types, and <code>a.extend(b[0])</code> fails if <code>b[0]</code> is not iterable.'],
  [9, ['<code>num1</code> in Line 1 is the same variable as <code>num1</code> in Line 5.', 'The output of <code>print(answer)</code> in Line 8 depends on the value of <code>num2</code>.', '<code>print(num2)</code> in Line 9 prints <code>7</code>.', 'A and B only', 'None of the above'], 'E', '<code>num1</code> in Line 1 is a separate local parameter, the result depends only on <code>num1</code>, and the outer <code>num2</code> is unchanged, so Line 9 prints 2.'],
  [9, ['The variable <code>word</code> has the value <code>\'classmate\'</code>', 'The second element of the list <code>records</code> contains a new memory address that points to the tuple <code>(\'lecturer\', 5)</code>', 'The function <code>do_mystery</code> has created new memory locations for the variables on Ln 5 and Ln 6: the string <code>word</code> and the list <code>records</code>', 'The function <code>do_mystery</code> has only modified the first part of the second element of the list <code>records</code> by changing it from <code>\'teacher\'</code> to <code>\'lecturer\'</code>', 'None of the above'], 'B', 'Assigning <code>word</code> inside the function only rebinds a local name. <code>records[1] = ...</code> puts a reference to a new tuple into slot 1 (tuples cannot be edited).'],
  [3, ['<code>x</code> and <code>y</code> can only be integers', '<code>x</code> and <code>y</code> must be the same numerical type', 'The function <code>do_something</code> prints the sum of <code>x</code> and <code>y</code>', 'All of the above', 'None of the above'], 'E', '<code>x + y</code> also works for floats, mixed int and float, strings and lists. The function returns the result and prints nothing.'],
  [5, ['<code>str1</code> is shorter than <code>str2</code> or is of the same length as <code>str2</code>', '<code>str1</code> contains <code>\'a\'</code>', 'if <code>str1</code> is shorter than <code>str2</code>, <code>str1</code> must contain <code>\'a\'</code>', 'if <code>str1</code> is longer than <code>str2</code>, <code>str1</code> must contain <code>\'a\'</code>', 'None of the above'], 'D', 'The loop ends when <code>len(str1) &lt;= len(str2)</code> or <code>\'a\'</code> is in <code>str1</code>. So if <code>str1</code> is still longer, it must contain <code>\'a\'</code>.'],
  [5, impl, 'A', 'II and III return after checking only the first character (II accepts <code>22a#00</code> and then <code>int</code> crashes, III crashes on a letter). Only I checks every character.'],
].map(([ch, o, a, e], i) => ({ n: 201 + i, no: i + 1, ch, q: text('s' + (201 + i)), o, a, e }));

// ---------- written questions the first version did not have ----------
const written = (n, no, pts, ch, title) => ({ n, no, pts, ch, q: `<p><b>${title}</b></p>` + text('q' + n), a: text('a' + n) });
const added = [
  written(16, 16, 7, 6, 'Lists, tracing and course codes.'),
  written(17, 17, 4, 8, 'Debugging: invalid ThinkCoin transactions.'),
  written(18, 18, 8, 7, 'Direct transfers.'),
  written(117, 7, 5, 8, 'Debugging: contact tracing.'),
  written(211, 1, 12, 5, 'Loops and De Morgan.'),
  written(212, 2, 4, 2, 'Debugging: powers.'),
  written(213, 3, 12, 5, 'Substrings.'),
  written(214, 4, 8, 8, 'Close contacts.'),
  written(215, 5, 10, 8, 'Debugging: family dictionary.'),
];

const isNew = (q) => q.n >= 201 || added.some((x) => x.n === q.n);
D.exam.mcq = D.exam.mcq.filter((q) => !isNew(q)).concat(mcq19);

// the short bold title stays, the full paper wording replaces the rest; model answers stay, minus the "no answer key" note
const wr = D.exam.wr.filter((q) => !isNew(q)).map((q) => {
  const title = /<b>([\s\S]*?)<\/b>/.exec(q.q)[1];
  return { ...q, q: `<p><b>${title}</b></p>` + text('q' + q.n), a: q.a.replace(/<p><i>Solution worked out for this guide[\s\S]*?<\/i><\/p>/, '') };
});
D.exam.wr = wr.concat(added).sort((a, b) => a.n - b.n);

D.secs = {
  Y25: [1, 18, 'AY2024-25 Final Exam', '18 questions'],
  Y21: [101, 117, 'AY2020-21 Final Exam', '17 questions'],
  Y20: [201, 215, 'AY2019-20 Final Exam', '13 questions'],
};
delete D.tabs;
D.pastTitle = 'Past Year Papers';
D.pastNote = 'Three real final exams: AY2024-25 Term 1, AY2020-21 Term 1 and AY2019-20 Term 2 (open book). The two older papers were run under the earlier course code IS111. Pick a year in the side menu (☰ on a phone). Each year shows its multiple-choice questions first. Switch <b>Show solutions</b> on to read the answers; leave it off to attempt the paper like an exam.';

const indent = /\n( +)"/.exec(raw)?.[1].length;
fs.writeFileSync(FILE, JSON.stringify(D, null, indent) + (raw.endsWith('\n') ? '\n' : ''));
console.log('mcq', D.exam.mcq.length, 'written', D.exam.wr.length);
