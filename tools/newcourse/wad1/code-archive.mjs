// IS113 Code Archive: one chapter per week, one section per example or exercise, every source file in full.
//   node tools/newcourse/wad1/code-archive.mjs "C:/Users/legen/VS CODE/WAD1/Syllabus"   reads the course folder into code-src.json
// build.mjs then turns code-src.json into the Code Archive tab (addArchive below).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { CTX } from './context.mjs';

const SRC = path.join(import.meta.dirname, 'code-src.json');
const WEEKS = [1, 2, 3, 4, 5, 9, 10, 11];

// titles; the context for each item is in context.mjs
const E = {
  1: {
    example: ['HTML Structure, Text and Lists', 'Relative Links and Images', 'Relative and Root Paths', 'Jumping to an id', 'Tables', 'Form Controls'],
    exercise: ['Headings and Paragraphs', 'Emphasised Text', 'Images, Links and Jumps', 'Timetable', 'Registration Form', 'Feedback Form'],
  },
  2: {
    exercise: ['Object References', 'Comparisons', 'Calculator', 'Finding a Person', 'Palindrome Check', 'Functions as Parameters'],
  },
  3: {
    exercise: { 7: 'Named Exports', 8: 'A Single Main Export', 9: 'Renaming and Whole-Module Import', 10: 'Combining Modules' },
  },
  4: {
    example: ['Node HTTP Server', 'npm Packages and Scripts', 'Express Server', 'Serving Static Files', 'Basic Routing', 'Express Router', 'Text Input with GET', 'Radio Buttons with POST', 'Drop-down with Redirect', 'Validating Checkboxes'],
    exercise: ['Installing nodemon', 'Cafe Pages and Routes', 'Form with Multiple Inputs', 'Server-Side Validation'],
  },
  5: {
    example: ['Separate Form and Process Routes', 'One Route for Form and Result', 'Form Handling with EJS', 'Validation and Display with EJS', 'Options from an Array', 'Options from an Object'],
    exercise: ['Course Registration with Template Literals', 'Course Registration with EJS', 'Country and Capital Lookup'],
  },
  9: {
    example: ['Displaying JSON Data', 'Writing Form Data to a File', 'Reading and Displaying a File', 'The Same App in MVC'],
    exercise: ['Five API Requests', 'File-Based Blog', 'Blog in MVC'],
  },
  10: {
    example: ['Connecting to MongoDB', 'Reading All Books'],
    exercise: ['Searching by ISBN', 'Adding a Book', 'Updating a Book', 'Deleting a Book'],
  },
  11: {
    example: ['Page Visit Counter with Sessions', 'Destroying a Session', 'Saving Form Data to MongoDB', 'Checking Objects in the Session', 'Middleware for Authorization', 'Hashing and Comparing'],
    exercise: ['Page Visit Counter', 'Registration', 'Login', 'Protecting the Profile', 'Admin Page by Role', 'Logout', 'Hashing Passwords'],
  },
};
const WEEK_NOTE = {
  1: 'Every page in this week is served by the same small static file server (server.js), shown once under the first example.',
};
const TEXT = /\.(html|js|ejs|json|css)$/;
const SKIP = /^(package(-lock)?\.json|\..*)$/;

const walk = (d, base = d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory()
  ? (f.name === 'node_modules' ? [] : walk(path.join(d, f.name), base))
  : TEXT.test(f.name) && !SKIP.test(f.name) ? [path.relative(base, path.join(d, f.name)).replace(/\\/g, '/')] : []));

const ORDER = ['server.js', 'app.js', 'index.js', 'routes/', 'controllers/', 'middleware/', 'models/', 'views/', 'public/', 'data/'];
const rank = (f) => { const i = ORDER.findIndex((o) => f === o || f.startsWith(o)); return i < 0 ? ORDER.length : i; };

function collect(root) {
  const out = [];
  let serverShown = false;
  for (const wk of WEEKS) {
    for (const [kind, dir] of [['example', 'Examples'], ['exercise', 'Exercises']]) {
      const folder = fs.readdirSync(path.join(root, dir)).find((n) => n.startsWith(`wk${wk}-`));
      if (!folder) continue;
      const nums = fs.readdirSync(path.join(root, dir, folder)).map((n) => (new RegExp(`^${kind}(\\d+)$`).exec(n) || [])[1]).filter(Boolean).map(Number).sort((a, b) => a - b);
      for (const n of nums) {
        const base = path.join(root, dir, folder, kind + n);
        let files = walk(base).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, 'en', { numeric: true }));
        if (wk === 1) files = files.filter((f) => { if (f !== 'server.js') return true; const first = !serverShown; serverShown = true; return first; });
        out.push({ wk, kind, n, files: files.map((f) => [f, fs.readFileSync(path.join(base, f), 'utf8').replace(/^﻿/, '').replace(/\r/g, '').replace(/\s+$/, '')]).filter(([, c]) => c) });
      }
    }
  }
  return out;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LANG = { js: 'js', html: 'html', ejs: 'ejs', json: 'json', css: 'css' };

export function addArchive(D) {
  const items = JSON.parse(fs.readFileSync(SRC, 'utf8'));
  const start = Math.max(...D.lessons.map((l) => l.n));
  const ns = [];
  WEEKS.forEach((wk, i) => {
    const n = start + i + 1, dn = i + 1;
    ns.push(n);
    const mine = items.filter((x) => x.wk === wk);
    const html = mine.map((x, k) => {
      const ex = x.kind === 'example';
      const title = ex ? E[wk].example?.[x.n - 1] : (Array.isArray(E[wk].exercise) ? E[wk].exercise[x.n - 1] : E[wk].exercise[x.n]);
      const ctx = ex ? CTX[wk].example?.[x.n - 1] : CTX[wk].exercise[x.n];
      if (!title || !ctx) throw new Error(`no title or context for week ${wk} ${x.kind} ${x.n}`);
      const [page, text, ...points] = ctx;
      const box = `<div class="t-callout info"><p><strong>${ex ? 'What it shows' : 'The task'}</strong> · <em>Week ${wk} Slides, page ${page}</em></p><p>${text}</p>${points.length ? `<ul>${points.map((p) => `<li>${p}</li>`).join('')}</ul>` : ''}</div>`;
      const note = wk === 2 && !ex && x.n === 6 ? 'The file shows two ways of writing each function side by side. Keep only one of each when you run it: declaring the same name twice is an error.' : '';
      const name = `Week ${wk} ${x.kind === 'example' ? 'Example' : 'Ex'} ${x.n}`;
      const id = `c-w${wk}-${x.kind}${x.n}`;
      const files = x.files.map(([f, code]) => `<div class="t-code filecode"><div class="t-code-header"><span>${LANG[f.split('.').pop()]}</span><strong class="ft">${f.split('/').pop()}</strong><code class="fp">wk${wk}/${x.kind}${x.n}/${f}</code></div><div class="t-code-body" tabindex="0">${esc(code)}</div></div>`).join('');
      return `<div class="t-section reveal" id="${id}"><div aria-level="2" class="t-h2" role="heading"><span class="t-num">${dn}.${k + 1}</span>${name}: ${esc(title)}</div>${box}${note ? `<div class="t-callout warn"><p>${esc(note)}</p></div>` : ''}${files}</div>`;
    }).join('');
    const count = (k) => mine.filter((x) => x.kind === k).length;
    const blurb = [count('example') && `${count('example')} examples`, count('exercise') && `${count('exercise')} exercises`].filter(Boolean).join(' and ') + ' with their full source.';
    const lead = WEEK_NOTE[wk] ? `<div class="t-callout info"><p>${WEEK_NOTE[wk]}</p></div>` : '';
    D.lessons.push({ n, dn, pick: true, title: `Week ${wk}`, tag: 'purple', icon: '📦', goal: blurb, subtitle: blurb, html: lead + html });
  });
  D.tabs = [{ key: 'code', ico: '📦', label: 'Code', x: ' Archive', ns, groups: [{ t: '📦 Weekly Code', ns, tag: 'purple' }] }];
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const items = collect(process.argv[2]);
  fs.writeFileSync(SRC, JSON.stringify(items, null, 1) + '\n');
  console.log('code archive:', items.length, 'items,', items.reduce((a, x) => a + x.files.length, 0), 'files');
}
