// Finals f9: short code patterns and when to use each (props, emit, Pinia, Axios CRUD, Vue functions). Re-runnable.
// House rule: :attr, @event, #slot; no id/placeholder next to v-model; keep every snippet as short as it can be.
import fs from 'fs';
import { code, ul, tbl, co, c } from './ex-lib.mjs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
D.THEORY = D.THEORY.filter((t) => t.id !== 'f9');
const L = (id, t) => `<a class="xl" onclick="go('th','${id}')">${t}</a>`;
const use = (t) => `<p><strong>Use it when:</strong> ${t}</p>`;

const html =
  `<p>The shortest correct version of each pattern, with when to reach for it. Learn these as templates: change the names, keep the shape. Style rule for all of them: write ${c(':attr')}, ${c('@event')}, ${c('#slot')} (not ${c('v-bind:')}, ${c('v-on:')}, ${c('v-slot:')}), and leave out ${c('id')} and ${c('placeholder')} unless asked.</p>` +

  `<h3>1. Props: parent sends data down</h3>` +
  code(`
<!-- Child: Card.vue -->
<script setup>
defineProps(['name', 'price'])
</script>
<template><h3>{{ name }}: {{ price }}</h3></template>

<!-- Parent -->
<Card name="Pen" :price="2" />
<Card v-for="p in products" :key="p.id" :name="p.name" :price="p.price" />`) +
  ul([
    `<strong>No colon = a fixed piece of text.</strong> ${c('name="Pen"')} hands over the characters P-e-n, always a string.`,
    `<strong>Colon = JavaScript.</strong> The quotes then hold an expression, not text: a variable (${c(':name="p.name"')}), a number (${c(':price="2"')}), true/false, an array or an object.`,
    `So why was ${c('name')} written without a colon? Because "Pen" is just text I typed. ${c(":name=\"'Pen'\"")} gives the same result with extra typing. Use the colon only when the value is <strong>not</strong> plain text.`,
    `<strong>The number trap:</strong> ${c('price="2"')} passes the string "2", so ${c('price + 1')} gives "21". ${c(':price="2"')} passes the number 2. Same for ${c('disabled="false"')} (a non-empty string, so truthy) vs ${c(':disabled="false"')}.`,
    `Left of ${c('=')} is the prop name the child declared. Right of ${c('=')} is the parent's value.`,
    `Pass a whole object with one prop: ${c(':product="p"')} and use ${c('product.name')} in the child.`,
    `Add types only if asked: ${c('defineProps({ price: Number })')}.`,
  ]) +
  tbl(['Written in the parent', 'Child receives', 'Why'], [
    [c('name="Pen"'), 'the string "Pen"', 'fixed text, no colon needed'],
    [c(':name="p.name"'), 'whatever p.name holds', 'a variable, so colon'],
    [c(':price="2"'), 'the number 2', 'not text, so colon'],
    [c('price="2"'), 'the string "2"', 'no colon: always text'],
    [c(":tags=\"['a', 'b']\""), 'an array', 'any JS value needs the colon'],
  ]) +
  use(`the parent owns the data and the child only displays it. The child must never change a prop.`) +

  `<h3>2. Emit: child tells the parent</h3>` +
  code(`
<!-- Child: Card.vue -->
<script setup>
const emit = defineEmits(['add'])
</script>
<template><button @click="emit('add', id)">Add</button></template>

<!-- Parent -->
<Card :id="p.id" @add="onAdd" />
<script setup>
function onAdd(id) { cart.value.push(id) }
</script>`) +
  ul([
    `The child calls ${c("emit('eventName', payload)")}. The parent listens with ${c('@eventName="handler"')}. The payload is the handler's first argument.`,
    `In the template you can write ${c("$emit('add', id)")} and skip the ${c('emit')} constant, but you still need ${c('defineEmits')} in the script if you use ${c('emit(...)')}.`,
  ]) +
  use(`the child has a button or input and the <strong>parent</strong> must change something. Props down, events up.`) +

  `<h3>3. Slots: parent sends content down</h3>` +
  code(`
<!-- Box.vue -->
<template><div class="box"><slot /></div></template>

<!-- Parent -->
<Box>Any HTML here</Box>

<!-- named slots: Book.vue has <slot name="title" /> and <slot name="author" /> -->
<Book>
  <template #title>{{ title }}</template>
  <template #author>{{ author }}</template>
</Book>`) +
  use(`the parent decides <em>what</em> goes inside (text, a button, a link) and the child decides <em>where</em> and the wrapper. For plain data, use a prop instead.`) +

  `<h3>4. Pinia: shared state</h3>` +
  code(`
// stores/cart.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCart = defineStore('cart', () => {
  const items = ref([])
  const total = computed(() => {
    let sum = 0
    for (const i of items.value) sum += i.price
    return sum
  })
  function add(item) { items.value.push(item) }
  return { items, total, add }
})

<!-- any component -->
<script setup>
import { useCart } from '@/stores/cart'
const cart = useCart()
</script>
<template>
  <button @click="cart.add(p)">Add</button>
  <p>{{ cart.items.length }} items, {{ cart.total }}</p>
</template>`) +
  tbl(['Pinia piece', 'Is really', 'Used as'], [
    ['state', c('ref()'), c('cart.items')],
    ['getter', c('computed()'), c('cart.total') + ' (no brackets)'],
    ['action', 'a function', c('cart.add(p)')],
  ]) +
  ul([
    `No ${c('.value')} outside the store file: the store unwraps refs for you.`,
    `Everything you want others to use must be in the ${c('return')} line.`,
    `Never destructure a store (${c('const { items } = useCart()')} loses reactivity).`,
  ]) +
  use(`two or more unrelated components need the same data (cart, login), so passing props through every level (prop drilling) is silly.`) +

  `<h3>5. Axios CRUD: the four calls</h3>` +
  code(`
import axios from 'axios'
const url = 'http://localhost:8000/posts'
const posts = ref([])

// READ: the array is in res.data
async function load() {
  const res = await axios.get(url)
  posts.value = res.data
}
// CREATE: body is the 2nd argument
async function add() {
  await axios.post(url, { subject: subject.value, entry: entry.value })
  await load()
}
// UPDATE: id in the URL, new data in the body
async function save(p) {
  await axios.put(url + '/' + p.id, { subject: p.subject, entry: p.entry })
  await load()
}
// DELETE: id in the URL, no body
async function remove(id) {
  await axios.delete(url + '/' + id)
  await load()
}
onMounted(load)`) +
  tbl(['Action', 'Method', 'URL', 'Body?'], [
    ['read all', 'GET', c('/posts'), 'no'],
    ['create', 'POST', c('/posts'), 'yes (2nd argument)'],
    ['update', 'PUT / PATCH', c('/posts/5'), 'yes'],
    ['delete', 'DELETE', c('/posts/5'), 'no'],
  ]) +
  ul([
    `${c('await')} only works inside an ${c('async')} function.`,
    `After a write, call ${c('load()')} again (or update the local array) so the page shows the change.`,
    `Wrap in ${c('try / catch')} when the question asks for error handling: ${c('catch (e) { error.value = e.message }')}.`,
  ]) +
  `<p>Fuller version: ${L('n77', 'Full CRUD skeleton')}.</p>` +

  `<h3>6. Vue functions: which one to use</h3>` +
  code(`
const count = ref(0)                                   // a value that changes the page
const double = computed(() => count.value * 2)        // a value worked out from others
watch(count, (now, before) => { /* side effect */ })  // run code WHEN something changes
onMounted(() => { /* run once when the page opens */ })
function inc() { count.value++ }                        // an action the user triggers`) +
  tbl(['Need', 'Use', 'Note'], [
    ['store a value the page shows', c('ref'), c('.value') + ' in script, not in template'],
    ['store an object or array', c('ref') + ' (or ' + c('reactive') + ')', 'ref is enough for the exam'],
    ['a value built from other values', c('computed'), 'cached, never assign to it, no brackets when used'],
    ['react to a change with a side effect (save, fetch)', c('watch'), 'not for plain calculations'],
    ['load data when the page opens', c('onMounted'), 'the usual place for the first GET'],
    ['respond to a click or submit', 'a function + ' + c('@click'), 'brackets only if you pass arguments'],
  ]) +
  co('tip', 'Decide in this order: is it data that changes (ref)? Is it worked out from other data (computed)? Does something need to happen <em>because</em> it changed (watch)? Does the user trigger it (function + @event)?');

D.THEORY.push({ id: 'f9', group: 'Finals', title: 'Code patterns: what to use when (props, emit, Pinia, Axios, Vue functions)', subtitle: 'The shortest correct version of each, in the short syntax', html });
fs.writeFileSync(F, JSON.stringify(D));
console.log('f9 added');
