// Adds the real 2026 Lab Test (FairHub) to practice-src.json as the first past paper. Re-runnable.
// Model answers live in tools/wad2/lt26/{q1.css,q2.vue,q3.vue,q4.vue}.
import fs from 'fs';
const F = 'tools/wad2/practice-src-before-q.json'; // apply-q.mjs turns this into practice-src.json
const j = JSON.parse(fs.readFileSync(F, 'utf8'));
const G = 'Past paper · 2026 lab test';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const code = (f) => '<pre class="code"><code>' + esc(fs.readFileSync('tools/wad2/lt26/' + f, 'utf8').trimEnd()) + '</code></pre>';
const tbl = (rows) => '<table><tr><th>Part</th><th>Marks</th><th>What to do</th></tr>' + rows.map(([a, m, t]) => `<tr><td>${a}</td><td>${m}</td><td>${t}</td></tr>`).join('') + '</table>';
const tip = (t) => `<div class="callout tip">${t}</div>`;
const warn = (t) => `<div class="callout warning">${t}</div>`;
const S = [
  { id: 'l26t-1', title: 'Q1 Basic CSS: FairHub course fair [5 marks]', subtitle: 'Flex navbar, centred banner, grid layout, stacked cards, footer',
    html: tbl([
      ['A', '1.5', 'Navbar: brand on the left, links on the right, vertically centred, 24px between links, no bullets'],
      ['B', '1', 'Banner contents centred; 10px between the h1 and the p; 20px between the p and the button'],
      ['C', '1', '<code>.layout</code>: sidebar 200px, content takes the rest, 20px gap, 24px spacing all round'],
      ['D', '0.5', 'Workshop cards: 20px of vertical space between them'],
      ['E', '1', 'Footer: links on one line, centred, 5px apart; "© 2026 FairHub" centred'],
    ]) + warn('<b>Rules:</b> edit only <code>q1.css</code>, vanilla CSS, add no new selectors. Write each answer under its <code>/* Part X */</code> comment.')
    + tip('A: <code>display:flex; justify-content:space-between; align-items:center</code> on the bar, <code>display:flex; gap:24px; list-style:none</code> on the list. B: centre with a column flex and <code>align-items:center</code>, spacing with <b>margin-bottom</b> (10px / 20px). C: <code>grid-template-columns: 200px 1fr</code>, <code>gap:20px</code>, <code>margin:24px</code>. D: flex column + <code>gap:20px</code>. E: footer <code>text-align:center</code>, link list flex + <code>justify-content:center; gap:5px</code>.')
    + warn('<b>Common slips:</b> <code>200px auto</code> is not the same as <code>200px 1fr</code> (use <code>1fr</code> so the content column takes the remainder); padding on the <code>p</code> instead of margin works visually but spaces the wrong thing; <code>justify-content:center</code> does nothing on a list that is not <code>display:flex</code>.')
    + '<h4>q1.css (solution)</h4>' + code('q1.css') },
  { id: 'l26t-2', title: 'Q2 Bootstrap: Registration form [5 marks]', subtitle: 'Responsive grid at three widths, d-lg-none, order, offset',
    html: tbl([
      ['A', '1', 'Below md (&lt; 768px): purple "Registration" title visible, menu collapsed into a hamburger, Workshop and every block full width, Dietary Preference <b>above</b> Title and Age, Title 5 cols, Age 4 cols (offset 1), Register below'],
      ['B', '2', 'md (768–991px): page text not legible on the scan, so this follows the given layout: Workshop full row, then Name/Email/Institution (5) and the personal-info block (5) side by side, Register (2) beside them, Dietary (8) below Title and Age'],
      ['C', '2', '≥ lg (992px+): purple title gone and the yellow "Registration" in the top bar; Workshop 3 cols; Name, Email, Institution 3; <code>#personalInfo</code> 4 (Title 5, Age 4 + offset 1, Dietary 8); Register 2'],
    ]) + warn('<b>Rules:</b> edit only <code>q2.vue</code>, Bootstrap 5.3 grid, utilities and breakpoints only. No custom CSS or libraries; do not change IDs or text; <b>keep the <code>offset-1</code> class</b>.')
    + tip('Mobile first: write the smallest layout with unprefixed classes (<code>col-12</code>), then add <code>col-md-*</code> and <code>col-lg-*</code> only where it changes. Show / hide with <b>display utilities</b>: <code>d-lg-none</code> (visible below lg), <code>d-none d-lg-block</code> (only from lg). Reorder with <code>order-1</code>, <code>order-md-4</code>. A row wraps after 12 columns: 3+3+4+2 = 12 at lg, 5+5+2 = 12 at md.')
    + warn('<b>Common slips:</b> <code>col-0</code> and <code>col-lg-0</code> do not exist in Bootstrap, so use <code>d-none</code> / <code>d-lg-none</code> to hide things. <code>col-sm-*</code> starts at 576px, so it does not change the phone layout the question asks about. An <code>offset-1</code> column plus its 4 cols must still fit in the row (5 + 1 + 4 = 10, so Dietary wraps to its own row).')
    + '<h4>q2.vue (solution)</h4>' + code('q2.vue') },
  { id: 'l26t-3', title: 'Q3 Basic Vue: Workshop finder [5 marks]', subtitle: 'v-for, search computed over two fields, v-if, :class',
    html: tbl([
      ['A', '1', 'Load <code>workshopData</code> and show it reactively as cards'],
      ['B', '2.5', 'Search box filters by <b>name or track</b>, case-insensitive. No match: show "No workshops found" with class <code>no-results</code> and hide the "Show enrolment details" checkbox'],
      ['C', '1.5', 'Checkbox toggles an "Enrolment: x / y" line on every card; a workshop under 50% full (enrolled / capacity) gets the class <code>lowEnrolment</code> dynamically'],
    ]) + warn('<b>Rules:</b> edit only <code>q3.vue</code>. <code>data.js</code> ("DO NOT MODIFY") is replaced by the grader with different workshops, so import it and never copy values into your file.')
    + tip('<code>computed</code> for the filtered list (it re-runs when <code>query</code> changes); <code>v-model</code> for the input and the checkbox; <code>v-if</code> on the message and on the checkbox; <code>:class="{ lowEnrolment: w.enrolled / w.capacity &lt; 0.5 }"</code>. Under 50% means <b>strictly</b> less than half: 20/40 is not low, 21/40 is not low, 5/20 is.')
    + warn('<b>Common slips:</b> searching only the name; putting <code>v-else</code> on the same element as <code>v-for</code>; <code>key="w.id"</code> without the colon (it is then the literal text, not the id); forgetting <code>class="no-results"</code> on the message; leaving the checkbox on screen when nothing matches.')
    + '<h4>q3.vue (solution)</h4>' + code('q3.vue') },
  { id: 'l26t-4', title: 'Q4 Vue + Axios: Equipment manager [6 parts]', subtitle: 'GET, filter by room, PUT toggle, POST with duplicate check, confirm then DELETE',
    html: tbl([
      ['a', '–', '<code>loadData()</code>: Axios GET <code>/api</code> into <code>rooms</code> and <code>equipment</code>'],
      ['b', '–', 'Clicking a room selects it (<code>selectRoom</code>), highlights its button, clears messages'],
      ['c', '1.5', '<code>displayedEquipment</code> computed filters by <code>selectedRoom</code>; fill each row with name, room, status in <code>&lt;td&gt;</code>'],
      ['d', '1.5', '<code>updateStatus()</code>: Done sets Done (or back to Pending if already Done); Damaged likewise; PUT, then show the status from the response'],
      ['e', '–', 'Add: POST <code>{name, room}</code> to the selected room; a case-insensitive duplicate in the same room shows "Duplicate item already exists in room. Addition is unsuccessful." and adds nothing'],
      ['f', '3', 'Remove is enabled only for Pending items; clicking it shows "Confirm removal of: {name} from {room} Room?" + Confirm; click again to cancel; another item replaces it; Confirm sends DELETE and removes the row'],
    ]) + tbl([['GET /api', '', '<code>{ rooms:[…], equipment:[{id,name,room,status}] }</code>'], ['POST /api', '', 'body <code>{name, room}</code> → <code>{ message, item }</code> (status Pending, new id). <b>The server does not check duplicates.</b>'], ['PUT /api/:id', '', 'body <code>{status}</code> → <code>{ message, item }</code>'], ['DELETE /api/:id', '', '<code>{ message, item }</code>']]).replace('<th>Part</th><th>Marks</th><th>What to do</th>', '<th>Call</th><th></th><th>Body and response</th>')
    + warn('<b>Rules:</b> edit only <code>q4.vue</code>, Axios for every call, backend <code>http://127.0.0.1:8000/api</code>. Do not hardcode rooms or equipment (the grader\'s <code>equipment.json</code> differs). The intro text and part a, b and e wording are not legible on the scan, so those rows follow the code comments and the screenshots. Marks for a, b and e are not legible either.')
    + tip('<b>Toggle:</b> <code>item.status === clickedStatus ? \'Pending\' : clickedStatus</code> then PUT. <b>Duplicate check before the POST</b>, with <code>.some()</code> and <code>toLowerCase()</code> on both names, so nothing is sent. <b>Remove:</b> <code>pendingRemoval</code> holds the whole item, so Confirm needs no argument; <code>toggleRemoval</code> flips between that item and <code>null</code>. The error box and the confirmation are <code>v-if</code> / <code>v-else-if</code>, so only one shows.')
    + warn('<b>Common slips:</b> assigning to a ref without <code>.value</code> (<code>newItemName = \'\'</code> does nothing); treating the POST response as the item (it is <code>response.data.item</code>); a typo in a function name that only fails at runtime; leaving <code>toggleRemoval</code> empty; <code>@click="confirmRemoval"</code> with no id when the function expects one; no default room, so the table is empty on load.')
    + '<h4>q4.vue (solution)</h4>' + code('q4.vue') },
].map((s) => ({ ...s, group: G }));
j.PRACTICE = [...S, ...j.PRACTICE.filter((x) => !x.id.startsWith('l26t-') && !/Paper overview/.test(x.title))];
fs.writeFileSync(F, JSON.stringify(j));
console.log('ok', j.PRACTICE.length);
