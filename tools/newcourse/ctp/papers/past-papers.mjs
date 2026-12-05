// IS1704 "Past Year Papers": puts the paper screenshots (public/papers/ctp, made by crop.ps1) into the past-exam
// questions of data.json and adds the questions the typed version did not have (AY2019-20 T2, 2020-21 Q7, 2024-25 Q16-18).
// Re-runnable. Run again after tools/newcourse/build.mjs ctp:  node tools/newcourse/ctp/papers/past-papers.mjs
import fs from 'node:fs';

const FILE = 'src/courses/ctp/data.json';
const raw = fs.readFileSync(FILE, 'utf8');
const D = JSON.parse(raw);

const files = fs.readdirSync('public/papers/ctp');
const imgs = (name, alt) => {
  const list = files.filter((f) => f.startsWith(name + '-')).sort((a, b) => parseInt(a.split('-')[1]) - parseInt(b.split('-')[1]));
  if (!list.length) throw new Error('no screenshot for ' + name);
  return list.map((f, i) => `<img class="paper" src="papers/ctp/${f}" alt="${alt}${list.length > 1 ? `, part ${i + 1}` : ''}. Tap to enlarge." loading="lazy">`).join('');
};
const shot = (n, label) => imgs('q' + n, `${label} as printed in the paper`);
const key = (n, label) => imgs('a' + n, `Answer to ${label}`);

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
].map(([ch, o, a, e], i) => ({ n: 201 + i, no: i + 1, ch, q: imgs('s' + (201 + i), `Question ${i + 1} as printed in the paper`), o, a, e }));

// ---------- written questions added from screenshots ----------
const written = (n, no, pts, ch, title) => ({ n, no, pts, ch, q: `<p><b>${title}</b></p>` + shot(n, `Question ${no}`), a: key(n, `question ${no}`) });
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

// typed question text -> screenshot (the short bold title stays); typed model answers stay, minus the "no answer key" note
const wr = D.exam.wr.filter((q) => !isNew(q)).map((q) => {
  const title = /<b>([\s\S]*?)<\/b>/.exec(q.q)[1];
  return { ...q, q: `<p><b>${title}</b></p>` + shot(q.n, `Question ${q.no || q.n}`), a: q.a.replace(/<p><i>Solution worked out for this guide[\s\S]*?<\/i><\/p>/, '') };
});
D.exam.wr = wr.concat(added).sort((a, b) => a.n - b.n);

D.secs = {
  Y25: [1, 18, 'AY2024-25 final exam', '18 questions'],
  Y21: [101, 117, 'AY2020-21 final exam', '17 questions'],
  Y20: [201, 215, 'AY2019-20 final exam', '13 questions'],
};
delete D.tabs;
D.pastTitle = 'Past Year Papers';
D.pastNote = 'Three real final exams: AY2024-25 Term 1, AY2020-21 Term 1 and AY2019-20 Term 2 (open book). The two older papers were run under the earlier course code IS111. Long questions are screenshots of the paper: <b>tap one to enlarge it</b>. Each year shows its multiple-choice questions first. Switch <b>Show solutions</b> on (top right) to read the answers; leave it off to attempt the paper like an exam.';

const indent = /\n( +)"/.exec(raw)?.[1].length;
fs.writeFileSync(FILE, JSON.stringify(D, null, indent) + (raw.endsWith('\n') ? '\n' : ''));
console.log('mcq', D.exam.mcq.length, 'written', D.exam.wr.length);
