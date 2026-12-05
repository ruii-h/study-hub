// IS113 Web Application Development 1: chapter structure + course wiring. Notes are written for this guide in notes.md.
import path from 'node:path';
import { lines, find, split } from '../src.mjs';
import m1 from './meta1.mjs';
import m2 from './meta2.mjs';
import m3 from './meta3.mjs';
import { fill } from './fill.mjs';
import { addArchive } from './code-archive.mjs';

const meta = { ...m1, ...m2, ...m3 };
for (const [n, f] of Object.entries(fill)) meta[n].fill = f;

const ls = lines(path.join(import.meta.dirname, 'notes.md'));
const secs = (n) => () => {
  const a = find(ls, new RegExp('^## ' + n + '\\. '));
  const b = find(ls, /^## \d+\. /, a + 1);
  return split(ls.slice(a + 1, b < 0 ? ls.length : b), '###').filter((s) => s.md.trim());
};

const ch = (n, title, tag, icon) => ({ n, label: String(n), title, tag, icon, sections: secs(n) });
const chapters = [
  ch(1, 'HTML Pages', 'blue', '📄'),
  ch(2, 'HTML Forms', 'blue', '📝'),
  ch(3, 'JavaScript Basics', 'yellow', '🟨'),
  ch(4, 'Strings, Arrays & Objects', 'yellow', '📋'),
  ch(5, 'Functions, Classes & Modules', 'yellow', '🔧'),
  ch(6, 'Node, npm & Express Routing', 'orange', '🖥️'),
  ch(7, 'Handling Form Data', 'orange', '📨'),
  ch(8, 'Template Literals & EJS', 'orange', '🧩'),
  ch(9, 'Asynchronous JavaScript', 'purple', '⏳'),
  ch(10, 'Files & MVC', 'purple', '📂'),
  ch(11, 'MongoDB & Mongoose', 'purple', '🗄️'),
  ch(12, 'Sessions, Authentication & Authorization', 'green', '🔐'),
];

export default {
  id: 'wad1', key: 'wad1_', code: 'IS113', title: 'Web Application Development 1', chapters,
  groups: [
    { t: 'HTML', ns: [1, 2], tag: 'blue' },
    { t: 'JavaScript', ns: [3, 4, 5], tag: 'yellow' },
    { t: 'Express Server', ns: [6, 7, 8], tag: 'orange' },
    { t: 'Data', ns: [9, 10, 11], tag: 'purple' },
    { t: 'Security', ns: [12], tag: 'green' },
  ],
  extra: {
    pqg: [['HTML', [1, 2]], ['JavaScript', [3, 4, 5]], ['Express server', [6, 7, 8]], ['Data', [9, 10, 11]], ['Security', [12]]],
  },
  template: { teach: 'none', glance: false, quick: false, namesTitle: 'Key terms', namesCols: ['Term', 'Meaning', 'Example or note'], summaryTitle: 'Chapter summary' },
  // notes are hand written for this guide: no source-tag or LaTeX cleaning (it would mangle ${...} in code)
  raw: true, minHard: 6, meta, codeQuestions: true, post: addArchive,
};
