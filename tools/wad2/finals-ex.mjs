// Finals chapter, part 2: worked exam-style questions with model answers (f7 open-ended, f8 close-ended). Re-runnable.
import fs from 'fs';
import { code, ul, ol, tbl, co, c } from './ex-lib.mjs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
D.THEORY = D.THEORY.filter((t) => !/^f[78]$/.test(t.id));
const add = (id, title, subtitle, html) => D.THEORY.push({ id, group: 'Finals', title, subtitle, html });
const q = (marks, text) => `<div class="callout info"><p><strong>Question (${marks} marks).</strong> ${text}</p></div>`;
const L = (id, t) => `<a class="xl" onclick="go('th','${id}')">${t}</a>`;

add('f7', 'Open-ended practice: questions with model answers', 'Vue, Axios and CSS written out in full, with the marking points',
  `<p>Open-ended questions are worth 10 marks each and you type the code. These are the shapes to expect. Cover the answer, write your own in a text editor, then compare. Each model answer is followed by what the marker is looking for.</p>` +

  `<h3>1. Vue: a list with a form</h3>` +
  q(10, 'Build a component that lets the user type a task, add it to a list, and tick it as done. Show how many tasks are not done.') +
  code(`
<script setup>
import { ref, computed } from 'vue'

const text = ref('')
const tasks = ref([])

const remaining = computed(() => tasks.value.filter(t => !t.done).length)

function addTask() {
  if (text.value.trim() === '') return
  tasks.value.push({ id: Date.now(), text: text.value, done: false })
  text.value = ''
}
</script>

<template>
  <input v-model="text" placeholder="New task" @keyup.enter="addTask">
  <button @click="addTask">Add</button>
  <ul>
    <li v-for="t in tasks" :key="t.id">
      <input type="checkbox" v-model="t.done">
      <span :class="{ done: t.done }">{{ t.text }}</span>
    </li>
  </ul>
  <p>{{ remaining }} left</p>
</template>`) +
  ul([
    `<strong>State:</strong> ${c('text')} and ${c('tasks')} are ${c('ref')}s, and the script uses ${c('.value')}.`,
    `<strong>Two-way input:</strong> ${c('v-model="text"')} on the box, and ${c('v-model="t.done"')} on each checkbox.`,
    `<strong>Event:</strong> ${c('@click')} calls ${c('addTask')}, and ${c('addTask')} clears the box afterwards.`,
    `<strong>List:</strong> ${c('v-for')} with a ${c(':key')} that is unique (${c('t.id')}, not the index).`,
    `<strong>Derived value:</strong> ${c('remaining')} is a ${c('computed')}, not a second variable you must remember to update.`,
    `<strong>Dynamic class:</strong> ${c(':class="{ done: t.done }"')} adds the class only when done is true.`,
  ]) +
  `<p>Related topics: ${L('n56', 'v-model')}, ${L('n57', 'v-for')}, ${L('n58', 'computed')}.</p>` +

  `<h3>2. Vue: parent and child</h3>` +
  q(10, 'Write a child ProductCard that shows a product and has an Add button. The parent shows three cards and a total number of items added.') +
  code(`
<!-- ProductCard.vue (CHILD) -->
<script setup>
const props = defineProps(['product'])        // receives data DOWN
const emit = defineEmits(['add'])              // sends events UP
</script>
<template>
  <div class="card">
    <h3>{{ product.name }}</h3>
    <p>\${{ product.price }}</p>
    <button @click="emit('add', product.id)">Add</button>
  </div>
</template>

<!-- ShopView.vue (PARENT) -->
<script setup>
import { ref } from 'vue'
import ProductCard from './ProductCard.vue'
const products = ref([
  { id: 1, name: 'Pen', price: 2 },
  { id: 2, name: 'Book', price: 12 },
  { id: 3, name: 'Bag', price: 30 },
])
const added = ref(0)
function onAdd(id) { added.value++ }
</script>
<template>
  <ProductCard v-for="p in products" :key="p.id" :product="p" @add="onAdd" />
  <p>Added: {{ added }}</p>
</template>`) +
  ul([
    `The child never changes ${c('product')}. It only <strong>emits</strong> ${c('add')}, and the parent decides what to do.`,
    `The parent <strong>imports</strong> the child, passes data with ${c(':product')}, and listens with ${c('@add')}.`,
    `${c('v-for')} sits on the child tag, so three cards appear from one line.`,
  ]) +
  `<p>Related topic: ${L('n60', 'Components: props, slots, emits')}.</p>` +

  `<h3>3. Axios: load, add, delete</h3>` +
  q(10, 'The API at http://localhost:8000/posts returns an array of posts. Show them, let the user delete one, and add a new one from a form with subject and entry.') +
  code(`
<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const url = 'http://localhost:8000/posts'
const posts = ref([])
const subject = ref('')
const entry = ref('')
const error = ref('')

async function load() {
  try {
    const res = await axios.get(url)
    posts.value = res.data
  } catch (e) {
    error.value = 'Failed to load: ' + e.message
  }
}

async function addPost() {
  try {
    await axios.post(url, { subject: subject.value, entry: entry.value })
    subject.value = ''
    entry.value = ''
    await load()                                  // refresh the table
  } catch (e) {
    error.value = 'Failed to add: ' + e.message
  }
}

async function removePost(id) {
  try {
    await axios.delete(url + '/' + id)
    posts.value = posts.value.filter(p => p.id !== id)   // update locally
  } catch (e) {
    error.value = 'Failed to delete: ' + e.message
  }
}

onMounted(load)
</script>

<template>
  <p v-if="error">{{ error }}</p>
  <form @submit.prevent="addPost">
    <input v-model="subject" placeholder="Subject">
    <input v-model="entry" placeholder="Entry">
    <button>Add</button>
  </form>
  <ul>
    <li v-for="p in posts" :key="p.id">
      {{ p.subject }}: {{ p.entry }}
      <button @click="removePost(p.id)">Delete</button>
    </li>
  </ul>
</template>`) +
  ul([
    `${c('onMounted(load)')} makes the first GET happen when the page opens.`,
    `${c('res.data')} goes into the ref, because the server returned an array.`,
    `POST sends the <strong>body as the second argument</strong>; DELETE puts the <strong>id in the URL</strong>.`,
    `After a write the list is refreshed (reload it, or filter the local array), so the page shows the change without a refresh.`,
    `Every call is in ${c('try / catch')} and uses ${c('await')}. The error text comes from the error, not a hard-coded string.`,
    `${c('@submit.prevent')} stops the browser reloading the page when the form is submitted.`,
  ]) +
  `<p>Related topics: ${L('n77', 'Full CRUD skeleton')}, ${L('n70', 'Know your JSON shape')}, ${L('n78', 'Axios checklist')}.</p>` +

  `<h3>4. CSS: write the rules for a described layout</h3>` +
  q(10, 'In a table, shade every even row, remove the border under the last row, and make a badge appear in the top right corner of each card. Lay three cards out in a row with equal space between them.') +
  code(`
tr:nth-child(even) { background-color: #f2f2f2; }
tr:last-child td   { border-bottom: none; }

.card  { position: relative; padding: 16px; border: 1px solid #ccc; }
.badge { position: absolute; top: 0; right: 0; }

.cards {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}`) +
  ul([
    `${c('nth-child(even)')} is the shading rule; ${c('last-child')} picks the last row only.`,
    `A corner badge needs <strong>both</strong>: ${c('position: relative')} on the card and ${c('position: absolute')} with ${c('top')} and ${c('right')} on the badge. Writing only the absolute half is the usual lost mark.`,
    `${c('display: flex')} on the <strong>container</strong> (not the cards) lays the children in a row, and ${c('justify-content: space-between')} spreads them out.`,
  ]) +
  `<p>Related topics: ${L('n34', 'Pseudo-classes')}, ${L('n25', 'Positioning')}, ${L('n29', 'Flexbox')}.</p>` +
  co('tip', 'Even a half-correct skeleton scores. Write the container and the key property first, then fill in details if time allows.'));

add('f8', 'Close-ended practice: the kinds of question in the first 20', 'Multiple-choice, multi-select and fill in the blanks, with how to answer each',
  `<p>The first 20 questions are 2 marks each, so each should take about a minute. These examples show the shapes.</p>` +

  `<h3>Multi-select: tick every correct option</h3>` +
  q(2, 'Which of these bind the <code>src</code> attribute of an image to a variable <code>url</code>? Select all that apply.') +
  ul([`A. ${c('<img :src="url">')}`, `B. ${c('<img v-bind:src="url">')}`, `C. ${c('<img src="{{ url }}">')}`, `D. ${c('<img src="url">')}`]) +
  `<p><strong>Answer: A and B.</strong> ${c(':src')} is the shorthand for ${c('v-bind:src')}, so both are correct. C is wrong because mustaches do not work inside attributes. D sets the literal text "url".</p>` +
  q(2, 'Which of these run a function when a button is clicked? Select all that apply.') +
  ul([`A. ${c('@click="save"')}`, `B. ${c('v-on:click="save"')}`, `C. ${c(':click="save"')}`, `D. ${c('@click="save()"')}`]) +
  `<p><strong>Answer: A, B and D.</strong> ${c('@')} and ${c('v-on:')} are the same. Calling with brackets also runs it on click. ${c(':click')} binds an attribute and is not an event.</p>` +

  `<h3>Predict the output</h3>` +
  q(2, 'What does the page show?') +
  code(`
const count = ref(2)
count.value = count.value * 3
// <p>{{ count }}</p>`) +
  `<p><strong>Answer: 6.</strong> The script uses ${c('.value')} to read and write. The template does not need ${c('.value')}.</p>` +

  `<h3>Selector and CSS recall</h3>` +
  q(2, 'Which selector styles only the <code>&lt;p&gt;</code> tags that are direct children of <code>.card</code>?') +
  ul([`A. ${c('.card p')}`, `B. ${c('.card > p')}`, `C. ${c('p.card')}`, `D. ${c('.card, p')}`]) +
  `<p><strong>Answer: B.</strong> A is any depth (descendant). C is a ${c('<p>')} that itself has class card. D is "card OR p".</p>` +

  `<h3>Bootstrap</h3>` +
  q(2, 'A column should take half the width on medium screens and up, and the full width on phones. Which classes do this? Select all that apply.') +
  ul([`A. ${c('col-6')}`, `B. ${c('col-md-6')}`, `C. ${c('col-12 col-md-6')}`, `D. ${c('md-6')}`]) +
  `<p><strong>Answer: B and C.</strong> A column class with no breakpoint (A, ${c('col-6')}) is half width on phones too. A ${c('col-md-*')} column is full width below the medium breakpoint anyway, so B works alone, and C states the phone width explicitly. D is not a class.</p>` +

  `<h3>Axios</h3>` +
  q(2, 'Fill in the blank to read the list from the response: <code>posts.value = response.____</code>') +
  `<p><strong>Answer: ${c('data')}.</strong> The server's payload is on ${c('response.data')}.</p>` +

  `<h3>Testing (no code to write)</h3>` +
  q(2, 'Two objects have the same contents but are different objects. Which matcher passes?') +
  ul([`A. ${c('toBe')}`, `B. ${c('toEqual')}`, `C. ${c('toBeTruthy')}`, `D. ${c('toHaveLength')}`]) +
  `<p><strong>Answer: B.</strong> ${c('toEqual')} compares contents. ${c('toBe')} needs the very same object.</p>` +
  co('tip', 'For multi-select, check every option on its own and do not stop at the first correct one. Treat equivalent syntax as the same answer.'));

fs.writeFileSync(F, JSON.stringify(D));
console.log('THEORY', D.THEORY.length);
