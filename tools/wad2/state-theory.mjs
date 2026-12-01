// Adds "what the variable holds after each step" code blocks (comments / console.log results) to the Vue topics, and removes the v-if text that was pasted four times. Re-runnable.
import fs from 'fs';
import { splitBlocks } from './blocks.mjs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const get = (id) => D.THEORY.find((t) => t.id === id);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const block = (key, lead, code) => `<p data-s="${key}">${lead}</p><pre class="code"><code>${esc(code)}</code></pre>`;
function add(id, key, needle, lead, code) {
  const t = get(id); if (t.html.includes(`data-s="${key}"`)) return;
  const B = splitBlocks(t.html), i = B.findIndex((b) => b.includes(needle));
  if (i < 0) { console.log('skip', id, key); return; }
  B.splice(i + 1, 0, block(key, lead, code)); t.html = B.join('\n');
}
{ const t = get('n53'), seen = new Set(); t.html = splitBlocks(t.html).filter((b) => { if (b.length < 60) return true; if (seen.has(b)) return false; seen.add(b); return true; }).join('\n'); }

add('n50', 'ref', '[wk4examples Example2.vue', '<strong>What the variable holds</strong> after each step:', `const count = ref(0)
console.log(count)        // RefImpl { value: 0 }   <- a box, not the number
console.log(count.value)  // 0

count.value = 5
console.log(count.value)  // 5   (and every {{ count }} on the page shows 5)

count = 7                 // ERROR: count is const, you replaced the box`);
add('n51', 'mustache', '[wk4 Example2.vue', '<strong>What the page shows</strong> after each step:', `const name = ref('Ann')
// {{ name }}            ->  Ann

name.value = 'Bo'
// {{ name }}            ->  Bo
// {{ name.toUpperCase() }} ->  BO
// {{ name.length }}     ->  2`);
add('n54', 'bind', '[wk4 Ex2.vue solution]', '<strong>What the attribute holds</strong> after each step (one-way: only the variable can change it):', `const imageUrl = ref('cat.png')
// <img :src="imageUrl">      ->  <img src="cat.png">

imageUrl.value = 'dog.png'
// <img :src="imageUrl">      ->  <img src="dog.png">   (Vue updated it)

// The user cannot change imageUrl by clicking the image:
// the data only flows variable -> attribute.`);
add('n54', 'bool', '[wk4 Example6.vue', '<strong>What the button becomes</strong> for each value:', `const isLoading = ref(true)
// <button :disabled="isLoading">  ->  <button disabled>

isLoading.value = false
// <button :disabled="isLoading">  ->  <button>   (the attribute is removed, not "disabled=false")`);
add('n54', 'class', 'Static and bound classes merge', '<strong>What the class attribute becomes</strong>:', `const isError = ref(true)
// :class="{ 'text-danger': isError }"   ->  class="text-danger"

isError.value = false
// :class="{ 'text-danger': isError }"   ->  class=""

// static + bound classes merge:
// class="box" :class="{ on: isOn }"     ->  isOn true: class="box on"
//                                           isOn false: class="box"`);
add('n55', 'event', '[wk5 Example1.vue', '<strong>What happens to the variable</strong> on each click:', `const count = ref(0)
function increment() { count.value++ }

// <button @click="increment">  {{ count }}
// click 1:  count.value -> 1   page shows 1
// click 2:  count.value -> 2   page shows 2
// click 3:  count.value -> 3   page shows 3`);
add('n56', 'model', '[wk5 Example4.vue]', '<strong>What the variable holds</strong> as the user types, and when the script changes it:', `const name = ref('Ann')
// <input v-model="name">   box shows: Ann

// user types "Bo" (box is now "Bo"):
console.log(name.value)   // 'Bo'      <- the variable followed the box

name.value = ''           // e.g. a Reset button
// box now shows: (empty)  <- the box followed the variable`);
add('n56', 'model2', 'v-model vs', '<strong>These two lines do the same thing</strong>:', `<input v-model="name">

<input :value="name" @input="name = $event.target.value">`);
add('n57', 'for', '[wk5 Example7.vue', '<strong>What the list renders</strong> as the array changes:', `const fruits = ref(['Apple', 'Pear', 'Fig'])
// <li v-for="f in fruits">  ->  Apple, Pear, Fig   (3 <li>)

fruits.value.push('Kiwi')
console.log(fruits.value) // ['Apple', 'Pear', 'Fig', 'Kiwi']   (4 <li>)

fruits.value = fruits.value.filter(f => f !== 'Pear')
console.log(fruits.value) // ['Apple', 'Fig', 'Kiwi']           (3 <li>)`);
add('n53', 'if', '[wk4 Example3.vue', '<strong>What is in the page</strong> for each value:', `const loggedIn = ref(true)
// <p v-if="loggedIn">Welcome back</p>   ->  in the page
// <p v-else>Please log in</p>           ->  not in the page at all

loggedIn.value = false
// <p v-if="loggedIn">Welcome back</p>   ->  not in the page at all
// <p v-else>Please log in</p>           ->  in the page`);
fs.writeFileSync(F, JSON.stringify(D));
