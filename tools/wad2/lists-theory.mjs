// Turns enumerating paragraphs in the theory into lists, and names the trial lab paper in its references. Runs on tools/wad2/data-before-q.json; safe to re-run (a block already converted no longer matches).
import fs from 'fs';
import { splitBlocks } from './blocks.mjs';
const F = 'tools/wad2/data-before-q.json';
let raw = fs.readFileSync(F, 'utf8');
raw = raw.replace(/\b2026 Q([1-4])/g, '2026 trial lab Q$1').replace(/2026 trial lab Q4 starter/g, '2026 trial lab Q4 starter');
const D = JSON.parse(raw);
const get = (id) => D.THEORY.find((t) => t.id === id);
const ul = (a) => '<ul>' + a.map((x) => '<li>' + x + '</li>').join('') + '</ul>';
const ol = (a) => '<ol>' + a.map((x) => '<li>' + x + '</li>').join('') + '</ol>';
const C = (s) => '<code>' + s + '</code>';
/** replace the first top-level block of topic `id` whose HTML contains `needle` */
function rep(id, needle, html) {
  const t = get(id), B = splitBlocks(t.html), i = B.findIndex((b) => b.includes(needle));
  if (i < 0) { console.log('skip', id, needle.slice(0, 40)); return; }
  B[i] = html; t.html = B.join('\n');
}
rep('n18', 'Source issues to know about', '<div class="callout warning"><p><strong>Source issues to know about</strong></p>' + ul([
  C('[wk2example4.html]') + ' uses ' + C('id="emphasis"') + ' <strong>twice</strong> and asks "is it a problem?". Yes: IDs must be unique per page. Use a class for repeated styling.',
  'The slide\'s "Exotic Examples" shows ' + C('input:selected') + '. That is <strong>not</strong> a CSS selector; the working one is ' + C('input:checked') + '.']) + '</div>');
rep('n38', 'Common grid errors', '<div class="callout mistake"><p><strong>Common grid errors</strong></p>' + ul([
  'Columns <strong>outside</strong> a ' + C('.row') + ': gutters and widths break.',
  'Using ' + C('col-sm-*') + ' when the question says <strong>md</strong>. Match the breakpoint named in the question exactly.',
  'Forgetting the small-screen class: ' + C('col-md-6') + ' alone stacks full-width on phones, which is often what you want. If you need 2 per line on phones, add ' + C('col-6') + '.',
  C('container') + ' inside ' + C('container') + ' (nested) ' + C('[wk3example3.html]') + ' works but wastes width; do not nest without a reason.',
  'Setting ' + C('justify-content-*') + ' on a ' + C('.col') + ' instead of the ' + C('.row') + '.']) + '</div>');
rep('n36', 'What it is:', '<p><strong>Bootstrap</strong> is "the most popular HTML, CSS, and JS framework for developing responsive, mobile first projects" ' + C('[Wk3 slides]') + '. In programmer terms, Bootstrap = ' + C('bootstrap.min.css') + ' + ' + C('bootstrap.min.js') + '.</p>' + ul([
  '<strong>Why it exists:</strong> you get a 12-column responsive grid, ready-made components and utility classes, so you write <strong>class names instead of CSS rules</strong>.',
  '<strong>When to use it:</strong> any time the question says "use Bootstrap", "responsive", "breakpoint", "navbar", "card" or "grid".',
  '<strong>When not to:</strong> if the question says <em>vanilla CSS</em> (Q1) do <strong>not</strong> use Bootstrap ' + C('[TRIAL26 Q1 instructions]') + '. In Q2 you may <strong>not</strong> add custom CSS ' + C('[TRIAL26 Q2 instructions]') + '.']));
rep('n53', 'chain is checked top to bottom', '<p>A ' + C('v-else-if') + ' chain is checked top to bottom and <strong>only the first true branch renders</strong>. Example with ' + C('score = 72') + ':</p>' + ul([
  C('v-if="score &gt;= 90"') + ' (Distinction): false, so move on',
  C('v-else-if="score &gt;= 70"') + ' (Merit): <strong>true, so this branch renders</strong>',
  C('v-else-if="score &gt;= 50"') + ' (Pass) and ' + C('v-else') + ' (Fail): not evaluated']) + '<p>If another element sits between a ' + C('v-if') + ' and its ' + C('v-else') + ', Vue cannot associate the two and reports an error.</p>');
rep('n67', 'three things every POST needs', '<p>Every POST needs <strong>three things</strong>:</p>' + ol([
  C('method: "POST"'), 'a ' + C('Content-Type') + ' header telling the server the body is JSON', 'a ' + C('body') + ' that is a <strong>string</strong> (' + C('JSON.stringify(...)') + '): you cannot pass a raw JS object as the body']));
rep('n97', 'General debugging workflow', '<p><strong>General debugging workflow (Chrome DevTools)</strong></p>' + ol([
  '<strong>Console tab:</strong> check for red errors <em>and</em> yellow warnings (Vue\'s reactivity warnings show here, not as hard errors).',
  '<strong>Network tab:</strong> for any Axios/fetch bug, check the actual request: was it sent to the right URL? Right method? Right body? What did the server actually respond with (status + body)?',
  '<strong>Elements tab:</strong> inspect the live DOM to see what actually rendered, versus what you expected your template/CSS to produce.',
  '<strong>"View page source" vs "Inspect":</strong> page source shows the original HTML sent by the server; Inspect shows the live, JS-modified DOM. For a Vue app these look very different, because Vue builds most of the DOM at runtime.']));
rep('n29', 'Item-level properties from', '<p>Item-level properties (set on the children, from the ' + C('[CSS Quiz p15 infographic]') + '):</p>' + ul([
  C('order') + ': position in the row', C('flex-grow') + ' (default 0): share of spare space', C('flex-shrink') + ' (default 1): willingness to shrink', C('flex-basis') + ': starting size',
  'shorthand ' + C('flex: grow shrink basis') + ', for example ' + C('flex: 1 1 200px')]));
rep('n39', 'mx-auto', '<p>Examples:</p>' + ul([C('mx-auto') + ': centres a fixed-width block', C('px-md-5') + ': padding left and right of size 5 from md upward', C('mb-3') + ': bottom margin, size 3', C('mt-auto') + ': top margin takes all spare space', C('ms-lg-4') + ': start-side margin, size 4, from lg upward'])
  + '<p>Approximate sizes (added context): 1 = 0.25rem, 2 = 0.5rem, 3 = 1rem, 4 = 1.5rem, 5 = 3rem.</p>');
rep('n41', 'WAI-ARIA adds attributes', '<p><strong>WAI-ARIA</strong> adds attributes that tell screen readers what elements mean ' + C('[Wk3 slides "Extra"]') + ':</p>' + ul([
  C('role="alert"') + ': what kind of element this is', C('aria-label') + ': a name for it', C('aria-expanded') + ', ' + C('aria-controls') + ', ' + C('aria-hidden') + ': its state and what it controls'])
  + '<p>Browsers do their best with them and ignoring them does not break the page. Copy the ones in the examples; do not delete them. Use ' + C('visually-hidden') + ' for text that only screen readers should read.</p>');
rep('n40', 'Rules from the slides: one slide needs', '<p>' + C('[wk3example13.html; Wk3 slides "Carousel: Cont\'d"]') + '. Rules from the slides:</p>' + ul([
  'one slide needs ' + C('.active') + ' or the carousel is invisible', 'give the carousel a unique ' + C('id'), 'controls and indicators point at it with ' + C('data-bs-target') + ' (or ' + C('href') + ' on links)']));
rep('n76', 'The browser blocks a page on', '<p>The browser blocks a page on ' + C('localhost:5173') + ' from reading responses from ' + C('localhost:8000') + ' unless the server sends ' + C('Access-Control-Allow-Origin') + '.</p>' + ul([
  'The blog server does this with the ' + C('cors()') + ' middleware ' + C('[wk5 server.js]'),
  'The CourseInfo server sets the headers manually and answers the ' + C('OPTIONS') + ' pre-flight ' + C('[TRIAL26 server.js]'),
  'You do not change the server in the lab test. If you see a CORS error, the server is either <strong>not running</strong> or on a different port/URL than your ' + C('API_URL') + '.']));
rep('n101', 'Stop a server with', '<p>' + C('[Wk4 slides "Quick Start"; TRIAL26 Question Script]') + '. Stop a server with <strong>Ctrl+C</strong>.</p>' + ul([
  'CourseInfo and bike servers: port <strong>8000</strong>', 'Vite (the Vue dev server): port <strong>5173</strong>', 'The blog server: also <strong>8000</strong> (do not run two at once)',
  'Menu pages ' + C('/q1') + ' to ' + C('/q4') + ' are linked from ' + C('menu.vue') + ' ' + C('[TRIAL26 menu.vue]')]));
rep('n66', 'An <strong>asynchronous request</strong> starts now', '<p>An <strong>asynchronous request</strong> starts now and finishes later, so the page does not freeze while it waits for a server ' + C('[Wk5 slides "Asynchronous Requests (1)"]') + '.</p>' + ul([
  'Vue itself has no HTTP library.', '<strong>Axios</strong> is a <strong>Promise-based</strong> HTTP client and "the recommended library for Vue"; it is similar to ' + C('fetch') + ' from WAD1 ' + C('[Wk5 slides]') + '.',
  'Use it to fetch JSON, or to create / read / update / delete (CRUD) data on a REST server.']));
fs.writeFileSync(F, JSON.stringify(D));

// ---- second batch
{
  const D2 = JSON.parse(fs.readFileSync(F, 'utf8')); D.THEORY = D2.THEORY;
  rep('n60', 'Take-away (components)', '<blockquote><p><strong>Take-away (components)</strong></p>' + ul([
    'define reusable templates as <strong>components</strong>', 'use <strong>props</strong> and <strong>slots</strong> to pass data and markup <em>in</em>',
    'use <strong>' + C('$emit') + ' / ' + C('defineEmits') + '</strong> with custom events (optionally carrying an argument) to pass data <em>back out</em>',
    'use ' + C('localStorage') + ' to persist non-sensitive data such as user preferences across page loads']) + '</blockquote>');
  rep('n94', 'Connection string parameters', '<p><strong>Connection string parameters</strong></p>' + ul([
    C('retryWrites=true') + ': automatically retries a write once if a transient network error occurs',
    C('w=majority') + ': write concern. The write must be acknowledged by a majority of replica-set members before it counts as successful (a durability guarantee)']));
  fs.writeFileSync(F, JSON.stringify(D));
}

// ---- plain-English glossary at the start of the notes
{
  const D3 = JSON.parse(fs.readFileSync(F, 'utf8')); D.THEORY = D3.THEORY;
  if (!get('n3g')) {
    const L = (id, t) => `<a class="xl" onclick="go('th','${id}')">${t}</a>`;
    const rows = [
      ['Element, tag, attribute', 'A tag is the <code>&lt;p&gt;</code> text in angle brackets; with its content it is an element; an attribute is an extra setting inside the tag, like <code>href="..."</code>.', L('n6', 'Core tags')],
      ['DOM', 'The live tree of elements the browser builds from your HTML. JavaScript (and Vue) change the page by changing this tree.', L('n47', 'Why Vue exists')],
      ['Selector, specificity', 'A selector says which elements a CSS rule targets. When two rules clash, the more specific one wins.', L('n19', 'Specificity')],
      ['Box model', 'Every element is a box: content, then padding, border and margin around it.', L('n20', 'The box model')],
      ['Flexbox, Grid', 'Two CSS tools for laying items out: Flexbox in one row or column, Grid in rows and columns together.', L('n29', 'Flexbox') + ' · ' + L('n30', 'Grid')],
      ['Breakpoint, viewport', 'The viewport is the visible screen area; a breakpoint is a width (like 768px) where the layout changes.', L('n32', 'Responsive design')],
      ['Utility class', 'A tiny Bootstrap class that does one job (<code>mt-3</code> = margin on top), so you write class names instead of CSS.', L('n39', 'Utility classes')],
      ['Component', 'A reusable piece of page (template + logic + style) in its own <code>.vue</code> file.', L('n60', 'Components')],
      ['Reactive, ref', 'Reactive data is watched by Vue: when it changes, the page updates itself. <code>ref()</code> makes one such value; read or change it with <code>.value</code> in script.', L('n50', 'Reactive state')],
      ['Directive', 'A special attribute that starts with <code>v-</code> (<code>v-if</code>, <code>v-for</code>, <code>v-model</code>) and tells Vue what to do with an element.', L('n52', 'Directive overview')],
      ['Prop, emit, slot', 'A prop passes data from parent to child; an emit sends an event from child to parent; a slot lets the parent put markup inside the child.', L('n60', 'Components')],
      ['Computed, watch', 'A computed value is worked out from other data and kept up to date; a watcher runs code when some data changes.', L('n58', 'computed and watch')],
      ['Router, route', 'The router shows a different component for each URL without reloading the page; a route is one URL-to-component rule.', L('n61', 'Vue Router')],
      ['API, endpoint', 'An API is a service your code can call; an endpoint is one URL on it (for example <code>/api/posts</code>).', L('n14', 'Web services and APIs')],
      ['JSON', 'A text format for data: <code>{ "name": "Ana", "age": 20 }</code>. Almost every API sends and receives it.', L('n70', 'JSON shape')],
      ['Request, response, status code', 'Your code sends a request; the server answers with a response and a status code (200 = OK, 404 = not found, 500 = server error).', L('n68', 'The four methods')],
      ['CRUD', 'Create, Read, Update, Delete: the four things you do to data, matching POST, GET, PUT and DELETE.', L('n68', 'The four methods')],
      ['Promise, async/await', 'A Promise is a result that arrives later. <code>await</code> pauses an <code>async</code> function until it does, so the code reads top to bottom.', L('n67', 'Promises and async/await')],
      ['CORS', 'A browser safety rule that blocks a page from reading another origin (another port, for instance) unless that server allows it.', L('n76', 'CORS')],
      ['Server, Express, MongoDB', 'The server runs your backend code; Express is the Node tool that defines its URLs; MongoDB stores the data.', L('n90', 'Express app structure')],
    ];
    D.THEORY.splice(D.THEORY.findIndex((t) => t.id === 'n0') + 1, 0, { id: 'n3g', group: 'HTML', title: 'Plain-English glossary', subtitle: 'The words used all through these notes', html: '<p>Stuck on a word? Look it up here first, then follow the link for the full topic.</p><table><thead><tr><th>Term</th><th>In plain English</th><th>Read more</th></tr></thead><tbody>' + rows.map((r) => '<tr><td><strong>' + r[0] + '</strong></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>').join('') + '</tbody></table>' });
  }
  fs.writeFileSync(F, JSON.stringify(D));
}
console.log('ok');
