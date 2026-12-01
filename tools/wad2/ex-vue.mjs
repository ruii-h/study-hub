import { start, code, ul, c } from './ex-lib.mjs';
const { add, done } = start('vue');

// ---------- JS / HTML basics
add('n9', `<h4>Worked example: the manual DOM work Vue replaces</h4>` + code(`
<button id="btn">Clicked 0 times</button>
<script>
  let count = 0
  const btn = document.getElementById('btn')       // 1. find the element
  btn.addEventListener('click', () => {            // 2. listen for a click
    count++                                        // 3. change the data
    btn.textContent = 'Clicked ' + count + ' times'  // 4. update the page BY HAND
  })
</script>`) + ul([
  `Steps 1 and 4 are the chore: you must find each element and rewrite it yourself every time the data changes.`,
  `In Vue you only do step 3. You change the ${c('ref')} and Vue redraws the page for you, which is why the course moves to Vue in Week 4.`,
]));
add('n10', `<h4>Worked example: names in use</h4>` + code(`
const firstName = 'Ann'              // lowerCamelCase: variables
function getFullName() { ... }       // lowerCamelCase: functions
class MasterCard { ... }             // UpperCamelCase: classes
// file: StudentGrade.vue            // UpperCamelCase: Vue component files
// <StudentGrade /> in a template   // same name used as the tag
// first_name                        // snake_case: you will meet it in JSON from servers`) + ul([
  `Use lowerCamelCase for anything you create in JavaScript, and PascalCase for components. Keep the server's own spelling when you read its JSON, for example ${c('available_bikes')}.`,
]));
add('n6', `<h4>Worked example: the tags in one small page</h4>` + code(`
<h1>Order form</h1>
<p>Pick a drink:</p>
<form>
  <input type="text" placeholder="Your name">
  <select>
    <option>Tea</option>
    <option>Coffee</option>
  </select>
  <button type="submit">Send</button>
</form>
<ul><li>Tea</li><li>Coffee</li></ul>
<table>
  <tr><th>Drink</th><th>Price</th></tr>
  <tr><td>Tea</td><td>$2</td></tr>
</table>`) + ul([
  `${c('<input>')} has no closing tag and its ${c('type')} decides what it is (text, checkbox, number).`,
  `${c('<select>')} holds ${c('<option>')}s. ${c('<ul>')} holds ${c('<li>')}s. ${c('<table>')} holds ${c('<tr>')} rows, which hold ${c('<th>')} or ${c('<td>')} cells.`,
]));
add('n15', `<h4>Worked example: one rule, many pages</h4>` + code(`
<!-- every page contains -->
<link rel="stylesheet" href="style.css">

/* style.css: edit once, every page changes */
h1 { color: navy }
p  { font-family: Arial, sans-serif }`) + ul([
  `${c('h1')} is the <strong>selector</strong> (what to style), ${c('color')} the <strong>property</strong>, ${c('navy')} the <strong>value</strong>.`,
  `Because the rules live in one file, changing ${c('navy')} to ${c('teal')} restyles the whole site at once.`,
]));

// ---------- Vue
add('n52', `<h4>Worked example: every directive in one component</h4>` + code(`
<script setup>
import { ref, computed } from 'vue'
const name = ref('')
const items = ref(['Tea', 'Coffee'])
const loading = ref(false)
const shout = computed(() => name.value.toUpperCase())
function add() { items.value.push(name.value); name.value = '' }
</script>

<template>
  <input v-model="name" placeholder="Drink">            <!-- two-way: typing changes name -->
  <button :disabled="!name" @click="add">Add</button>   <!-- :disabled = v-bind, @click = v-on -->
  <p v-if="loading">Loading...</p>                      <!-- inserted only when true -->
  <p v-else>{{ shout }}</p>                             <!-- computed value in {{ }} -->
  <ul><li v-for="(d, i) in items" :key="i">{{ d }}</li></ul>  <!-- one <li> per item -->
</template>`) + ul([
  `${c('v-model')}: typing in the box updates ${c('name')}, and changing ${c('name')} updates the box.`,
  `${c(':disabled')} (short for ${c('v-bind:disabled')}) switches the attribute on while ${c('name')} is empty. ${c('@click')} (short for ${c('v-on:click')}) runs ${c('add')}.`,
  `${c('v-if')} / ${c('v-else')}: only one of the two paragraphs exists in the page at a time.`,
  `${c('v-for')} repeats the ${c('<li>')} for each item, and ${c(':key')} gives each one a stable identity.`,
]));
add('n62', `<h4>Worked example: the same counter in both styles</h4>` + code(`
<!-- Options API (old: you only need to RECOGNISE it) -->
<script>
export default {
  props: ['start'],
  emits: ['change'],
  data() { return { count: 0 } },
  methods: {
    add() { this.count++; this.$emit('change', this.count) },
  },
}
</script>

<!-- <script setup> (what you WRITE) -->
<script setup>
import { ref } from 'vue'
const props = defineProps(['start'])
const emit = defineEmits(['change'])
const count = ref(0)
function add() { count.value++; emit('change', count.value) }
</script>`) + ul([
  `Spot the old style by ${c('export default {')}, ${c('data()')}, ${c('methods:')} and ${c('this.')}.`,
  `${c('data()')} becomes ${c('ref()')}, ${c('methods')} become plain functions, ${c('this.count')} becomes ${c('count.value')}, and ${c('this.$emit')} becomes ${c('emit')}.`,
]));
add('n61', ul([
  `${c('routes')} is a list of "if the URL is this, show this component". ${c("path: '/'")} shows ${c('MainMenu')} at the home address.`,
  `${c("path: '/Example10/:name'")}: the colon marks a <strong>route parameter</strong>. The URL ${c('/Example10/Ann')} shows ${c('Example10')} with ${c('name')} equal to ${c('Ann')}.`,
  `${c("redirect: '/Example1'")} sends anyone who visits ${c('/invalid')} on to ${c('/Example1')}.`,
  `${c('createWebHistory')} uses normal-looking URLs with no ${c('#')}. The router is then registered with ${c('app.use(router)')} in ${c('main.js')}.`,
]), '// router/index.js');
add('n61', `<h4>Worked example: using the router in a component</h4>` + code(`
<script setup>
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()        // READ where we are
const router = useRouter()      // CHANGE where we are
const who = route.params.name   // 'Ann' when the URL is /Example10/Ann
function goHome() { router.push('/') }
</script>

<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/Example10/Ann">Ann's page</RouterLink>
  </nav>
  <h1>Hello {{ who }}</h1>
  <button @click="goHome">Back</button>
  <RouterView />                <!-- the matched page is drawn here -->
</template>`) + ul([
  `${c('useRoute()')} reads the current URL (${c('route.params.name')}). ${c('useRouter()')} moves you somewhere (${c("router.push('/')")}).`,
  `${c('<RouterLink>')} is a link that does not reload the page. ${c('<RouterView>')} is the slot where the matching component appears.`,
]));

// ---------- Axios
add('n66', ul([
  `${c('pnpm add axios')} downloads it once into the project. Then every file that needs it starts with ${c("import axios from 'axios'")}.`,
]), 'pnpm add axios');
add('n68', `<h4>Worked example: all four methods against one list</h4>` + code(`
const url = 'http://localhost:8000/posts'

const list = await axios.get(url)                        // READ all
const one  = await axios.get(url + '/3')                 // READ one: id in the URL
const found = await axios.get(url, { params: { mood: 'happy' } })  // -> /posts?mood=happy

const made = await axios.post(url, { subject: 'Hi', entry: 'Text', mood: 'ok' })  // CREATE: body 2nd
const saved = await axios.put(url + '/3', { subject: 'Hi', entry: 'New', mood: 'ok' })  // REPLACE: id + body
await axios.delete(url + '/3')                           // REMOVE: id, no body`) + ul([
  `${c('get')} and ${c('delete')} take <strong>no body</strong>; their optional second argument is the config (${c('params')}, headers).`,
  `${c('post')} and ${c('put')} take the <strong>body as the second argument</strong>. A common mistake is putting the data first or in the config.`,
  `${c('put')} and ${c('delete')} point at one item, so the id goes in the URL.`,
]));
add('n69', `<h4>Worked example: what <code>response</code> looks like</h4>` + code(`
const response = await axios.get('http://localhost:8000/posts/3')

console.log(response.status)       // 200
console.log(response.statusText)   // 'OK'
console.log(response.data)         // { id: 3, subject: 'Hi', entry: '...', mood: 'ok' }
console.log(response.data.subject) // 'Hi'

post.value = response            // WRONG: the whole wrapper
post.value = response.data       // RIGHT: just the payload`) + ul([
  `${c('response')} is a wrapper. The thing the server sent is inside ${c('response.data')}, already turned from JSON into a JavaScript object or array.`,
  `If you store ${c('response')} instead of ${c('response.data')}, ${c('v-for')} and ${c('{{ post.subject }}')} find nothing and the page looks empty.`,
]));
add('n70', `<h4>Worked example: look at the JSON, then drill in</h4>` + code(`
// Server A returns an ARRAY:          [ { "id": 1, "name": "Ann" }, { "id": 2, "name": "Bo" } ]
users.value = response.data                     // the array itself

// Server B returns an OBJECT wrapping the array:   { "courseInfo": [ { "id": 1 } ] }
courses.value = response.data.courseInfo        // go one level in

// Server C nests deeper:   { "slip": { "advice": "Be kind" } }
advice.value = response.data.slip.advice        // two levels in`) + ul([
  `Open the URL in the browser or ${c('console.log(response.data)')} first. Then write the path to the part you need.`,
  `If the template does ${c('v-for="course in courses"')} but ${c('courses')} holds the whole object, nothing renders. The ref must hold the <strong>array</strong>.`,
]));
add('n78', `<h4>Worked example: a request that ticks every box</h4>` + code(`
import axios from 'axios'                              // import present
import { ref } from 'vue'
const posts = ref([])

async function addPost(post) {                         // async function
  try {                                                // try / catch
    await axios.post('http://localhost:8000/posts', {  // right URL, await
      subject: post.subject, entry: post.entry, mood: post.mood,   // keys match the server
    })
    const res = await axios.get('http://localhost:8000/posts')
    posts.value = res.data                             // .data, and .value to write the ref
  } catch (error) {
    alert('Could not save: ' + error.message)          // message from the error, not hard-coded
  }
}`) + ul([
  `Walk down the checklist and point at the line that satisfies each row. If you can find all of them in your own answer, it is probably right.`,
]));
add('n67', ul([
  `${c('async function loadData')} lets you use ${c('await')} inside it. ${c('await axios.get(...)')} pauses this function until the server answers, then gives you the response.`,
  `${c('try')} holds the call. If the server is off or sends an error, JavaScript jumps to ${c('catch')} instead of crashing.`,
  `${c('onMounted(loadData)')} runs the function once when the component first appears on screen, which is when you normally want the first load.`,
]), 'const API_URL');
add('n75', ul([
  `The ${c('.env')} file keeps the key out of your code. Vite only exposes names that start with ${c('VITE_')}.`,
  `In the component you read it as ${c('import.meta.env.VITE_OPENWEATHER_API_KEY')} and add it to the request, for example ${c('params: { appid: key }')}.`,
]), 'VITE_OPENWEATHER');
add('n76', `<h4>What the error looks like and how to read it</h4>` + code(`
// Browser console, your Vue app is on http://localhost:5173 and the API on http://localhost:8000:
// Access to XMLHttpRequest at 'http://localhost:8000/posts' from origin 'http://localhost:5173'
// has been blocked by CORS policy

// The fix is on the SERVER, not in Vue. The server must say "that origin may call me":
server.use(cors())`) + ul([
  `The request reached the server, but the <strong>browser</strong> refused to give your code the answer because the server did not allow your origin.`,
  `Different port means different origin. Changing your Axios call does not fix it; the server has to send the allow header. In this course the provided server already does.`,
]), 'server.use(cors());');
add('n91', `<h4>Worked example: verb, URL and status together</h4>` + code(`
// CREATE: POST /posts, body has all fields
const r1 = await axios.post('/posts', { subject: 'A', entry: 'B', mood: 'ok' })
r1.status      // 201 Created, r1.data is the new post with its id

// READ one that does not exist
try { await axios.get('/posts/999') }
catch (e) { e.response.status }   // 404 Not Found

// REPLACE: PUT needs EVERY field
try { await axios.put('/posts/3', { subject: 'only this' }) }
catch (e) { e.response.status }   // 400 Bad Request: entry and mood are missing`) + ul([
  `Success codes (200, 201) arrive as a normal ${c('response')}. 4xx and 5xx make Axios <strong>throw</strong>, so they land in ${c('catch')} and you read ${c('error.response.status')}.`,
  `400 means "your data is wrong", 404 means "that id does not exist", 500 means "the server broke".`,
]));
add('n93', `<h4>Worked example: calling the blog contract</h4>` + code(`
const base = 'http://localhost:8000/posts'

await axios.post(base + '/', { subject: 'Day 1', entry: 'Hello', mood: 'happy' })  // 201 + new post
const all = (await axios.get(base + '/')).data                                      // array
const one = (await axios.get(base + '/' + all[0].id)).data                          // one post
await axios.put(base + '/' + one.id, { subject: 'Day 1', entry: 'Edited', mood: 'calm' })  // 200
await axios.delete(base + '/' + one.id)                                             // 200`) + ul([
  `Each line is one row of the contract table: same path, same method, same fields.`,
  `Use the response of the create call to get the new ${c('id')} instead of guessing one.`,
]));
add('n79', ul([
  `<strong>State:</strong> the users array, the search text and the loading and error flags are all ${c('ref')}s.`,
  `<strong>Load:</strong> ${c('onMounted')} calls the Axios GET once and fills the array from ${c('response.data')}.`,
  `<strong>Derived list:</strong> a ${c('computed')} filters the users by the search text. The template loops over the computed list, so the table updates as you type.`,
]), '&lt;script setup&gt;');
done();
