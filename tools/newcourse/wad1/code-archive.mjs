// IS113 Code Archive: one chapter per week, one section per example or exercise, every source file in full.
//   node tools/newcourse/wad1/code-archive.mjs "C:/Users/legen/VS CODE/WAD1/Syllabus"   reads the course folder into code-src.json
// build.mjs then turns code-src.json into the Code Archive tab (addArchive below).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SRC = path.join(import.meta.dirname, 'code-src.json');
const WEEKS = [1, 2, 3, 4, 5, 9, 10, 11];

// [title, task]  (task only for exercises, in our own words)
const E = {
  1: {
    example: ['HTML Structure, Text and Lists', 'Relative Links and Images', 'Relative and Root Paths', 'Jumping to an id', 'Tables', 'Form Controls'],
    exercise: [
      ['Headings and Paragraphs', 'Complete the page with a heading and a paragraph.'],
      ['Emphasised Text', 'Complete the page using headings, paragraphs and strong text.'],
      ['Images, Links and Jumps', 'Show two dogs with 200 by 200 images, with links that jump to each name.'],
      ['Timetable', 'Build your timetable as a table, trying colspan and rowspan.'],
      ['Registration Form', 'Collect names, email, password, gender (radios) and game interests (checkboxes).'],
      ['Feedback Form', 'Collect a title, name, feedback type (drop-down) and comments, each with a label.'],
    ],
  },
  2: {
    exercise: [
      ['Object References', 'Say what each variable holds after the original array and object are changed.'],
      ['Comparisons', 'Evaluate a list of comparisons and conversions and check them against your guesses.'],
      ['Calculator', 'Build a simple calculator that handles bad input.'],
      ['Finding a Person', 'Loop through an array, find "The Chosen One" and log the name and age.'],
      ['Palindrome Check', 'Check whether the entered text is a palindrome, ignoring spaces.'],
      ['Your Own forEach', 'Write a function that applies a function to every item of an array.', 'The file shows two ways of writing each function side by side. Keep only one of each when you run it: declaring the same name twice is an error.'],
    ],
  },
  3: {
    exercise: {
      7: ['Named Exports', 'Export two functions from one module and use both in app.js.'],
      8: ['A Single Main Export', 'Export log as the main export and also expose warn.'],
      9: ['Renaming and Whole-Module Import', 'Import one function under a new name, and also import the whole module.'],
      10: ['Combining Modules', 'Use three modules together to calculate and format a result.'],
    },
  },
  4: {
    example: ['Node HTTP Server', 'npm Packages and Scripts', 'Express Server', 'Serving Static Files', 'Basic Routing', 'Express Router', 'Text Input with GET', 'Radio Buttons with POST', 'Drop-down with Redirect', 'Validating Checkboxes'],
    exercise: [
      ['Installing nodemon', 'Initialise a project, install nodemon and start the server through an npm script.'],
      ['Cafe Pages and Routes', 'Serve a static menu page with links to two routes.'],
      ['Form with Multiple Inputs', 'Process a registration form with several fields.'],
      ['Server-Side Validation', 'Report missing fields instead of accepting the form.'],
    ],
  },
  5: {
    example: ['Separate Form and Process Routes', 'One Route for Form and Result', 'Form Handling with EJS', 'Validation and Display with EJS', 'Options from an Array', 'Options from an Object'],
    exercise: [
      ['Course Registration with Template Literals', 'Build a course drop-down form that validates the choice.'],
      ['Course Registration with EJS', 'Move the form to EJS, add Full Time / Part Time radios and validate both.'],
      ['Country and Capital Lookup', 'Tick countries and show their capitals.'],
    ],
  },
  9: {
    example: ['Displaying JSON Data', 'Writing Form Data to a File', 'Reading and Displaying a File', 'The Same App in MVC'],
    exercise: [
      ['Five API Requests', 'Fetch five pieces of advice and show them in a numbered table.'],
      ['File-Based Blog', 'Save blog posts to a JSON file and show the newest first.'],
      ['Blog in MVC', 'Split the blog into routes, controller, model and view.'],
    ],
  },
  10: {
    example: ['Connecting to MongoDB', 'Reading All Books'],
    exercise: [
      ['Searching by ISBN', 'Find one book by ISBN, or say it was not found.'],
      ['Adding a Book', 'Create a book from a form and report failures such as a repeated ISBN.'],
      ['Updating a Book', 'Edit the rating and price of an existing book.'],
      ['Deleting a Book', 'Confirm, then delete a book.'],
    ],
  },
  11: {
    example: ['Setting Up Sessions', 'Reading and Destroying a Session', 'Sessions in MVC', 'Hashing with bcrypt', 'Login with Middleware', 'Environment Variables'],
    exercise: [
      ['Page Visit Counter', 'Count visits to /stats in the session.'],
      ['Registration', 'Register a user, then redirect to login (or back on failure).'],
      ['Login', 'Check the credentials and redirect to the profile.'],
      ['Sessions after Login', 'Remember the logged-in user in the session.'],
      ['Admin Page by Role', 'Send admins to their own profile page.'],
      ['Protecting Routes', 'Use middleware so only the right users reach each page.'],
      ['Logout', 'Destroy the session and return to login.'],
    ],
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
      const info = x.kind === 'example' ? [E[wk].example?.[x.n - 1]] : (Array.isArray(E[wk].exercise) ? E[wk].exercise[x.n - 1] : E[wk].exercise[x.n]);
      if (!info || !info[0]) throw new Error(`no title for week ${wk} ${x.kind} ${x.n}`);
      const [title, task, note] = info;
      const name = `Week ${wk} ${x.kind === 'example' ? 'Example' : 'Ex'} ${x.n}`;
      const id = `c-w${wk}-${x.kind}${x.n}`;
      const files = x.files.map(([f, code]) => `<div class="t-code filecode"><div class="t-code-header"><span>${LANG[f.split('.').pop()]}</span><strong class="ft">${f.split('/').pop()}</strong><code class="fp">wk${wk}/${x.kind}${x.n}/${f}</code></div><div class="t-code-body" tabindex="0">${esc(code)}</div></div>`).join('');
      return `<div class="t-section reveal" id="${id}"><div aria-level="2" class="t-h2" role="heading"><span class="t-num">${dn}.${k + 1}</span>${name}: ${esc(title)}</div>${task ? `<p>${esc(task)}</p>` : ''}${note ? `<div class="t-callout warn"><p>${esc(note)}</p></div>` : ''}${files}</div>`;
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
