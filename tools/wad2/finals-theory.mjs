// Adds the "Finals" chapter (group 'Finals', Exam toolkit) to tools/wad2/data-before-q.json. Re-runnable (ids f1..f6 are replaced).
import fs from 'fs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
D.THEORY = D.THEORY.filter((t) => !/^f[1-6]$/.test(t.id));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const code = (s) => `<pre class="code"><code>${esc(s.replace(/^\n+|\s+$/g, ''))}\n</code></pre>`;
const co = (k, h) => `<div class="callout ${k}"><p>${h}</p></div>`;
const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ul = (a) => `<ul class="t-rule-list">${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const ol = (a) => `<ol>${a.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const L = (id, t) => `<a class="xl" onclick="go('th','${id}')">${t}</a>`;
const add = (id, title, subtitle, html) => D.THEORY.push({ id, group: 'Finals', title, subtitle, html });

add('f1', 'Paper format, marks and strategy', 'What the finals look like and where to spend your time',
  `<h3>The paper</h3>` +
  tbl(['Part', 'Questions', 'Marks each', 'Total'], [
    ['<strong>Close-ended</strong> (multiple-choice, multi-select, fill in the blanks, etc.)', '20', '2', '40'],
    ['<strong>Open-ended</strong> (a big text box where you type many lines of code)', '4', '10', '40'],
  ]) +
  `<p>Half the marks are quick recall and half are code you type yourself. The two halves ask for different skills, so prepare them differently.</p>` +
  co('warning', '<strong>Multi-select:</strong> some close-ended questions have more than one right answer, so read <em>every</em> option before you tick. Equivalent syntax counts as the same answer, for example <code>:src</code> is the same as <code>v-bind:src</code>, and <code>@click</code> is the same as <code>v-on:click</code>.') +
  `<h3>Which topic is written, which is only recalled</h3>` +
  tbl(['Topic', 'Close-ended (first 20)', 'Open-ended (typed code)', 'Difficulty'], [
    ['<strong>Vue</strong>', 'Yes', '<strong>Yes, write it in full</strong>', 'Much easier than CSS, lots of marks'],
    ['<strong>Axios</strong>', 'Yes', '<strong>Yes, write it in full</strong>', 'Easy, lots of marks'],
    ['<strong>CSS</strong>', 'Yes', '<strong>Yes, write it in full</strong>', 'The hardest'],
    ['<strong>Bootstrap</strong>', 'Yes', '<strong>No</strong>, only a short answer if at all', 'Quick marks'],
    ['<strong>Testing</strong>', 'Yes', '<strong>No code</strong>, theory only', 'Quick marks'],
  ]) +
  `<h3>Be strategic</h3>` +
  ul([
    'You do not need to complete every question.',
    'Collect the <strong>Vue and Axios</strong> marks first: they carry a lot of marks and are the easiest to write.',
    'Pick up the <strong>Bootstrap and testing</strong> marks in the close-ended part, where they are quick.',
    'Leave <strong>CSS</strong> for last. It is the hardest, so it is the worst place to burn your time early.',
  ]) +
  co('tip', 'Everything is marked by hand. A minor syntax slip can be overlooked, but code that is jarringly wrong will not be. Write clean, readable code and the marker can follow your idea.') +
  `<h3>Where the code questions come from</h3>` +
  `<p>The coding is <strong>not as heavy as the lab test</strong>, but it is <strong>similar to the weekly exercises</strong>. So the best practice is to redo the weekly exercises from a blank page, not to reread the lab-test solutions.</p>`);

add('f3', 'What you must write in full: Vue, Axios and CSS', 'The three open-ended topics, with the minimum you should be able to type from memory',
  `<p>Open-ended answers go in one big text box. There is no editor, no autocomplete and no run button, so you have to know the shapes of the code by heart. Below is the minimum for each topic. If you can type these without looking, you are covered.</p>` +
  `<h3>Vue (easy, lots of marks)</h3>` +
  ul([
    `Script setup with <code>import { ref, computed } from 'vue'</code>, then state in <code>ref()</code> and read or change it with <code>.value</code> in the script. See ${L('n50', 'Reactive state with ref')}.`,
    `Directives: <code>v-if</code> / <code>v-else</code>, <code>:attr</code>, <code>@click</code>, <code>v-model</code> and <code>v-for</code> with a <code>:key</code>. See ${L('n52', 'Directive overview')}.`,
    `<code>computed</code> for values worked out from other state, and a method for an action. See ${L('n58', 'computed, methods and watch')}.`,
    `A child component with <code>defineProps</code> and <code>defineEmits</code>, and a parent that passes props down and listens with <code>@</code>. See ${L('n60', 'Components: props, slots, emits')}.`,
  ]) +
  code(`
<script setup>
import { ref, computed } from 'vue'

const tasks = ref([{ id: 1, text: 'Study Vue', done: false }])
const newText = ref('')

const remaining = computed(() => tasks.value.filter(t => !t.done).length)

function addTask() {
  if (!newText.value.trim()) return
  tasks.value.push({ id: Date.now(), text: newText.value, done: false })
  newText.value = ''
}
</script>

<template>
  <input v-model="newText" @keyup.enter="addTask" />
  <button @click="addTask">Add</button>
  <p v-if="tasks.length === 0">Nothing to do</p>
  <ul v-else>
    <li v-for="t in tasks" :key="t.id" :class="{ done: t.done }">
      <input type="checkbox" v-model="t.done" /> {{ t.text }}
    </li>
  </ul>
  <p>{{ remaining }} left</p>
</template>`) +
  `<h3>Axios (easy, lots of marks)</h3>` +
  ul([
    `The four methods: <code>get(url)</code>, <code>post(url, body)</code>, <code>put(url, body)</code>, <code>delete(url)</code>. See ${L('n68', 'The four methods')}.`,
    `The data is on <code>res.data</code>, not on <code>res</code>. Check the JSON shape before you assign it. See ${L('n69', 'The response object')} and ${L('n70', 'Know your JSON shape')}.`,
    `<code>async</code> / <code>await</code> inside <code>try</code> / <code>catch</code>, then load the list again or update the local array after a write. See ${L('n77', 'Full CRUD skeleton')}.`,
    `Use the URL the question gives you. Do not invent your own.`,
  ]) +
  code(`
import axios from 'axios'
import { ref, onMounted } from 'vue'

const items = ref([])
const error = ref('')
const url = 'http://localhost:3000/api/items'   // use the URL from the question

async function load() {
  try {
    const res = await axios.get(url)
    items.value = res.data            // data is on res.data
  } catch (e) {
    error.value = 'Could not load: ' + e.message
  }
}
async function add(name) {
  await axios.post(url, { name })      // body is the 2nd argument
  await load()
}
async function save(item) {
  await axios.put(url + '/' + item.id, item)
  await load()
}
async function remove(id) {
  await axios.delete(url + '/' + id)   // no body
  await load()
}
onMounted(load)`) +
  `<h3>CSS (hardest, so do it last)</h3>` +
  ul([
    `Selectors: <code>.class</code>, <code>#id</code>, <code>*</code>, and child <code>&gt;</code> versus descendant (a space). See ${L('n18', 'Selectors')}.`,
    `Pseudo-classes: <code>:first-child</code>, <code>:last-child</code>, <code>:nth-child(even)</code>. See ${L('n34', 'Pseudo-classes and pseudo-elements')}.`,
    `Box model: <code>padding</code> (inside the border), <code>border</code>, <code>margin</code> (outside). See ${L('n20', 'The box model')}.`,
    `Positioning: <code>relative</code> on the parent, <code>absolute</code> on the child. See ${L('n25', 'Positioning')}.`,
    `Layout: Flex (hard) and Grid (not many questions). See ${L('n29', 'Flexbox')} and ${L('n30', 'CSS Grid')}.`,
  ]) +
  code(`
.card > p       { margin: 0 }                  /* only <p> directly inside .card */
.card p         { color: #333 }                /* any <p> inside .card, any depth */
tr:nth-child(even) { background: #f2f2f2 }
li:last-child   { border-bottom: none }

.box   { padding: 16px; border: 1px solid #999; margin: 8px auto; text-align: center }

.wrap  { position: relative }
.badge { position: absolute; top: 0; right: 0 }

.row   { display: flex; flex-direction: row; justify-content: space-between; align-items: center }

.grid  { display: grid; grid-template-columns: 1fr 2fr 1fr; grid-template-rows: auto auto; gap: 8px }
.wide  { grid-column: 1 / 3 }`) +
  co('tip', 'Writing the code from a blank page is the whole point. Redo the weekly exercises with the notes closed, then compare.'));

add('f2', 'CSS: the topics the briefing named', 'Everything on the slide, one line each',
  `<h3>Basic CSS (you need to know how to code it)</h3>` +
  ul([
    '<strong>Selectors:</strong> class <code>.</code>, id <code>#</code>, all <code>*</code>, and the direct child selector <code>&gt;</code> versus the descendant selector.',
    '<strong>Pseudo-classes</strong> (keyword arguments): <code>:first-child</code>, <code>:last-child</code>, <code>:nth-child(even)</code> and so on.',
    '<strong><code>padding</code>, <code>border</code>, <code>margin</code></strong>.',
    '<strong>Others:</strong> <code>text-align</code>, <code>vertical-align</code> and so on.',
    '<strong>CSS positioning:</strong> <code>absolute</code>, <code>relative</code> and so on.',
  ]) +
  `<h3>Child vs descendant combinator</h3>` +
  tbl(['Selector', 'Name', 'What it targets'], [
    ['<code>div &gt; p</code>', 'Child combinator', 'Only <code>&lt;p&gt;</code> tags directly inside <code>&lt;div&gt;</code>'],
    ['<code>div p</code>', 'Descendant combinator', 'Any <code>&lt;p&gt;</code> tag inside <code>&lt;div&gt;</code>, however deeply nested'],
  ]) +
  `<h3>Week 2 layout</h3>` +
  ul([
    '<strong>CSS Grid</strong> (not a lot of questions): <code>.grid-container</code>, <code>grid-template-rows</code> / <code>grid-template-columns</code>, grid items and grid rows.',
    '<strong>CSS Flex</strong> (the hard one): <code>flex-flow</code>, <code>flex-direction</code> and so on.',
  ]) +
  `<h3>Quick recall table</h3>` +
  tbl(['If the question says…', 'Think…'], [
    ['"only the paragraphs directly inside"', '<code>div &gt; p</code>'],
    ['"every paragraph inside, however deep"', '<code>div p</code> (descendant)'],
    ['"every second row"', '<code>:nth-child(even)</code> (or <code>odd</code> for 1st, 3rd, 5th)'],
    ['"last item has no border"', '<code>:last-child { border: none }</code>'],
    ['"put a badge in the corner of a card"', 'card <code>position: relative</code>, badge <code>position: absolute</code>'],
    ['"centre the text"', '<code>text-align: center</code>'],
    ['"space items out in a row"', '<code>display: flex</code> + <code>justify-content</code>'],
    ['"a 3-column page"', '<code>display: grid</code> + <code>grid-template-columns</code>'],
  ]) +
  `<p>Deeper explanations: ${L('n18', 'Selectors')}, ${L('n34', 'Pseudo-classes')}, ${L('n20', 'The box model')}, ${L('n25', 'Positioning')}, ${L('n29', 'Flexbox')}, ${L('n30', 'CSS Grid')}.</p>`);

add('f4', 'Bootstrap: only in the first 20, and short', 'Recognise the classes; you will not write a long answer',
  `<p>Bootstrap shows up only in the <strong>close-ended</strong> part (the first 20 questions). It is never one of the four big open-ended questions, so you never need to build a whole page with it. At most you write a short answer.</p>` +
  `<h3>What to recall</h3>` +
  ul([
    `<strong>The grid:</strong> a <code>.container</code> holds <code>.row</code>s, and a row holds columns such as <code>.col-md-6</code>. The 12-column rule and the breakpoints are in ${L('n38', 'The grid system')}.`,
    `<strong>Utility classes:</strong> spacing like <code>mt-3</code> and <code>p-2</code>, text like <code>text-center</code>, display like <code>d-flex</code>. See ${L('n39', 'Utility classes')}.`,
    `<strong>Components:</strong> know what a card, navbar, button and alert class is called. See ${L('n40', 'Components')}.`,
    `<strong>Use in a project:</strong> where Bootstrap is installed and loaded. See ${L('n37', 'Installing Bootstrap')}.`,
  ]) +
  tbl(['Class', 'Does'], [
    ['<code>container</code>', 'Centres the page content and sets a max width'],
    ['<code>row</code> / <code>col-md-6</code>', 'A row of up to 12 columns; the column takes 6 of 12 from the md breakpoint up'],
    ['<code>d-flex</code>', 'Makes an element a flex container'],
    ['<code>mt-3</code>, <code>mb-2</code>, <code>p-4</code>', 'Margin top, margin bottom, padding on all sides'],
    ['<code>text-center</code>', 'Centres the text'],
    ['<code>btn btn-primary</code>', 'A styled primary button'],
  ]) +
  co('tip', 'Bootstrap questions are quick marks. Answer them in the first pass so you bank them before the harder open-ended questions.'));

add('f5', 'Testing: theory only, no code', 'What you are asked, and what you are not',
  `<p>Testing questions do <strong>not</strong> ask you to write code. They ask whether you know the ideas and can read a short test. This is the cheapest topic on the paper.</p>` +
  `<h3>Know the theory</h3>` +
  ul([
    `${L('w10a', 'Verification vs validation')}: built it right vs built the right thing.`,
    `${L('w10b', 'Regression testing and TDD')}: re-test after a change; write the test first.`,
    `${L('w10c', 'Load testing')}: normal expected traffic, not extreme.`,
    `${L('w10d', 'Unit vs integration vs E2E')}: how much is involved, from one function to the whole app.`,
  ]) +
  `<h3>Know the shape of a test</h3>` +
  `<p><code>describe</code> groups the tests, each <code>it</code> is one test case, and each <code>expect</code> is one assertion. See ${L('w10e', 'Anatomy of a unit test')}.</p>` +
  tbl(['Matcher', 'What it checks'], [
    ['<code>toBe()</code>', 'Exact equality (<code>Object.is</code>) for primitives, or exact reference identity for objects'],
    ['<code>toEqual()</code>', 'Deep equality of objects and arrays (contents, not identity)'],
    ['<code>toBeTruthy()</code> / <code>toBeFalsy()</code>', 'Whether a value evaluates to true or false in a boolean context'],
    ['<code>toHaveLength()</code>', 'The <code>.length</code> of a string or array'],
    ['<code>toContain()</code>', 'Whether an array or string contains an item or substring'],
  ]) +
  `<h3>The usual traps</h3>` +
  ul([
    '<code>toBe</code> on two different objects with the same contents fails; <code>toEqual</code> passes.',
    '<code>toBeTruthy</code> accepts anything truthy (a non-empty string, a number other than 0), not only <code>true</code>.',
    'Verification is about the spec; validation is about the user.',
  ]) +
  co('tip', 'No code to write, so read each option carefully and move on. Do not spend long here.'));

add('f6', 'Exam-day plan', 'An order to work in, and how to write code answers',
  `<h3>Order to work in</h3>` +
  ol([
    '<strong>Close-ended, first pass (20 questions, 2 marks each).</strong> Answer the Bootstrap, testing and Vue ones you are sure of. Skip any that stall you.',
    '<strong>Vue open-ended.</strong> The easiest big marks.',
    '<strong>Axios open-ended.</strong> Also easy, and the pattern is always get, post, put, delete.',
    '<strong>Return to skipped close-ended questions.</strong>',
    '<strong>CSS open-ended, last.</strong> Do what you can; partial code still earns marks.',
  ]) +
  `<h3>How to write a code answer in a plain text box</h3>` +
  ul([
    '<strong>Indent properly.</strong> There is no auto-format, and a person has to read it.',
    '<strong>Write the skeleton first</strong> (script, template, or the selector blocks), then fill in the details.',
    '<strong>Use the names from the question</strong> (variables, URL, class names) so the marker can match them.',
    '<strong>Do not stall on a minor syntax detail.</strong> Marking is by hand, so a small slip can be overlooked. Keep moving.',
    '<strong>Add a short comment</strong> if a step is unusual, so the marker sees your intention.',
  ]) +
  `<h3>Last-minute checks</h3>` +
  ul([
    'Multi-select: did you tick every correct option, including equivalent syntax like <code>@click</code> and <code>v-on:click</code>?',
    '<code>.value</code> in the script, no <code>.value</code> in the template.',
    '<code>:key</code> on every <code>v-for</code>.',
    '<code>res.data</code> for Axios, and the URL the question gave.',
    'Child selector <code>&gt;</code> versus descendant (a space).',
  ]) +
  co('warning', 'Do not leave a big question blank. A half-correct skeleton earns more than nothing.'));

fs.writeFileSync(F, JSON.stringify(D));
console.log('THEORY', D.THEORY.length);
