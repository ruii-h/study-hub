import { start, code, ul, c } from './ex-lib.mjs';
const { add, done } = start('test');

// ---------- Vue extras
add('w11a', ul([
  `The function <strong>creates fresh state every time it is called</strong>: two components that call ${c('useCounter()')} each get their own separate ${c('count')}.`,
  `It returns the refs and functions the component needs. The caller just takes what it wants.`,
]), '// composables/useCounter.js');
add('w11a', `<h4>Worked example: using the composable</h4>` + code(`
<script setup>
import { useCounter } from '../composables/useCounter'
const { count, doubleCount, increment, reset } = useCounter(10)   // start at 10
</script>

<template>
  <p>{{ count }} (double {{ doubleCount }})</p>   <!-- 10 (double 20) -->
  <button @click="increment">+1</button>          <!-- 11 (double 22) -->
  <button @click="reset">Reset</button>           <!-- back to 10 -->
</template>`) + ul([
  `Destructuring gives you the same refs the composable made, so they stay reactive in the template.`,
  `The argument ${c('10')} becomes ${c('initialValue')}, so ${c('reset')} returns to 10, not 0.`,
]));
add('w11b', `<h4>Worked example: the same cart count, drilled vs stored</h4>` + code(`
<!-- Prop drilling: App -> Layout -> Navbar -> CartBadge all just pass cart along -->
<App>          <Layout :cart="cart">
<Layout>       <Navbar :cart="cart">
<Navbar>       <CartBadge :cart="cart">
<CartBadge>    {{ cart.length }}

// With a store: CartBadge reads it directly, nothing is passed through
import { useCartStore } from '@/stores/cart'
const cart = useCartStore()          // {{ cart.itemCount }}`) + ul([
  `With props, ${c('Layout')} and ${c('Navbar')} must accept and forward ${c('cart')} even though they never use it. Add one more layer and you edit them all again.`,
  `With a store, any component imports it and reads what it needs. The components in between know nothing about it.`,
]));
add('w11c', ul([
  `${c('createPinia()')} makes the store system, and ${c('app.use(createPinia())')} plugs it into the app once. Without this line, calling a store throws an error.`,
  `The Bootstrap imports in the same file are unrelated to Pinia; they just share ${c('main.js')}.`,
]), "import { createApp } from 'vue'");
add('w11c', `<h4>Worked example: state, getter and action together</h4>` + code(`
// stores/cart.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])                                          // STATE: the data
  const itemCount = computed(() => items.value.length)           // GETTER: derived from state
  function addToCart(p) { items.value.push(p) }                  // ACTION: changes state
  return { items, itemCount, addToCart }                         // expose all three
})

// in any component
const cart = useCartStore()
cart.addToCart({ id: 1, title: 'Pen' })     // action
// {{ cart.itemCount }}                      -> 1   (getter updates by itself)`) + ul([
  `<strong>State</strong> is ${c('ref')}, <strong>getters</strong> are ${c('computed')}, <strong>actions</strong> are functions. That is why a Pinia store looks like a composable with a name.`,
  `Whatever is not in the ${c('return')} object cannot be used from outside.`,
]));
add('w11e', `<h4>Worked example: one store, three components</h4>` + code(`
<!-- ProductCard.vue: writes -->
<button @click="cart.addToCart(product)">Add to cart</button>

<!-- NavBar.vue: reads -->
<span>Cart ({{ cart.itemCount }})</span>

<!-- CartView.vue: reads and writes -->
<tr v-for="i in cart.items" :key="i.productId">
  <td>{{ i.title }}</td>
  <td><button @click="cart.decreaseQty(i.productId)">-</button> {{ i.qty }}
      <button @click="cart.increaseQty(i.productId)">+</button></td>
</tr>
<p>Total {{ cart.totalPrice }}</p>

// each of them has: const cart = useCartStore()`) + ul([
  `Three components, no props between them. A click in ${c('ProductCard')} changes the store, and ${c('NavBar')} and ${c('CartView')} update at once because they read the same store.`,
  `This is the whole point of MiniShop: shared state lives in the store, not in any one page.`,
]));
add('n141', ul([
  `This is the same store written the short way: ${c('ref')} for state, ${c('computed')} for getters, functions for actions, and ${c('return')} to expose them.`,
  `${c("defineStore('counter', ...)")} gives the store a unique name. Calling ${c('useCounterStore()')} in a component returns the one shared copy.`,
]), '// src/stores/counter.js');

// ---------- Testing
add('w10a', `<h4>Worked example: the lockout, verified and validated</h4>` + code(`
// VERIFICATION: does the code follow the spec "lock after 5 failures"?
it('locks after 5 failed logins', () => {
  const acct = new Account()
  for (let i = 0; i < 5; i++) acct.login('wrong')
  expect(acct.locked).toBe(true)
})
// VALIDATION is not a unit test: you ask users "is 5 too strict for phones?"`) + ul([
  `The test proves the code matches the written requirement (verification).`,
  `It cannot tell you whether the requirement itself is right. That needs real users (validation).`,
]));
add('w10b', `<h4>Worked example: TDD, test first</h4>` + code(`
// 1. RED: write the test first. It fails because add() does not exist yet.
import { add } from './SimpleFunction'
it('adds two numbers', () => { expect(add(2, 3)).toBe(5) })

// 2. GREEN: write the smallest code that passes.
export function add(a, b) { return a + b }

// 3. REFACTOR: tidy the code, re-run. The same test is now a regression test:
//    if a later change breaks add(), this test fails straight away.`) + ul([
  `<strong>Regression testing</strong> means re-running old tests after a change to catch things you broke.`,
  `<strong>TDD</strong> means the test comes first: red (fails), green (passes), refactor.`,
]));
add('w10c', `<h4>Worked example: what a load test says</h4>` + code(`
// Scenario: the shop normally gets about 200 users at once
// Load test:   simulate 200 users browsing and checking out
//              -> pass if pages answer in under 2 seconds and nothing errors
// NOT load testing: 20,000 users at once (that is stress testing, "beyond normal")`) + ul([
  `Load testing uses the traffic you <strong>expect</strong>. It asks "does it still work and stay fast at normal busy times?".`,
]));
add('w10d', `<h4>Worked example: the same feature at three levels</h4>` + code(`
// UNIT: one function alone
expect(calculateGrade(85)).toBe('A')

// INTEGRATION: real components working together
const wrapper = mount(StudentProfile)                    // parent + its real children
expect(wrapper.text()).toContain('A')

// E2E: the whole app in a real browser
await page.goto('http://localhost:5173')
await page.getByLabel('Score').fill('85')
await expect(page.getByText('Grade: A')).toBeVisible()`) + ul([
  `The bigger the scope, the more realistic the test, but the slower it runs and the harder it is to find the cause of a failure.`,
]));
add('w10f', `<h4>Worked example: a spec and its output</h4>` + code(`
// SimpleFunction.js
export function add(a, b) { return a + b }

// SimpleFunction.spec.js
import { describe, it, expect } from 'vitest'
import { add } from './SimpleFunction'
describe('add', () => {
  it('adds positives', () => { expect(add(2, 3)).toBe(5) })
  it('adds negatives', () => { expect(add(-1, -1)).toBe(-2) })
})

// terminal: pnpm vitest SimpleFunction.spec.js
//  ✓ SimpleFunction.spec.js (2 tests)
//  Test Files 1 passed   Tests 2 passed`) + ul([
  `The spec sits next to the file it tests and imports from it. If the import path or its capital letters are wrong, the whole file fails.`,
  `A red ✗ line shows which ${c('it')} failed, what you expected and what you actually got.`,
]));
add('w10k', `<h4>Worked example: fragile vs robust for one button</h4>` + code(`
// Component: <button class="btn-save" @click="save">Save</button>

// FRAGILE: breaks if someone renames the class or restructures the HTML
expect(wrapper.html()).toBe('<button class="btn-save">Save</button>')
expect(wrapper.find('.btn-save').exists()).toBe(true)

// ROBUST: checks what a user can see and do
expect(wrapper.text()).toContain('Save')
await wrapper.find('button').trigger('click')
expect(wrapper.emitted('saved')).toBeTruthy()`) + ul([
  `The fragile tests fail after a harmless refactor even though the feature still works.`,
  `The robust tests only fail when the behaviour changes: the label is gone or clicking no longer saves.`,
]));
add('w10m', `<h4>Worked example: an E2E test reads like a user</h4>` + code(`
import { test, expect } from '@playwright/test'

test('login shows the dashboard', async ({ page }) => {
  await page.goto('http://localhost:5173/login')       // open the real app
  await page.getByLabel('Username').fill('ann')        // type like a user
  await page.getByRole('button', { name: 'Log in' }).click()
  await expect(page.getByText('Welcome, ann')).toBeVisible()   // check what appears
})`) + ul([
  `There are no components or imports from your app: the test drives a real browser against the running app.`,
  `${c('await')} is everywhere because every browser action takes time.`,
]));
add('w10r', `<h4>Worked example: the run, record and debug loop</h4>` + code(`
// 1. Test Explorer (beaker icon): click the green triangle next to a test to run it
// 2. Record new test: opens a browser; every click and typed value is written as code
// 3. Pick locator: click an element in the browser to get its locator text
// 4. Show browser / debug: tick it, set a breakpoint, step through the actions
//
// A recorded step looks like:
await page.getByRole('textbox', { name: 'Score' }).fill('85')`) + ul([
  `You rarely type Playwright code from scratch. Record it, then read and tidy what was generated.`,
]));
add('w10n', ul([
  `${c("findAll('button')")} returns the five buttons. ${c("trigger('click')")} clicks one and ${c('await')} waits for Vue to redraw.`,
  `${c("wrapper.emitted('rating-selected')")} is a record of the events the child sent up. Each entry is an <strong>array of the arguments</strong>, which is why the payload 4 is checked as ${c('[4]')}.`,
]), 'const wrapper = mount(RatingSelector)');

// ---------- Debugging
add('n64', `<h4>Worked example: three bugs, wrong and right</h4>` + code(`
// 1. Button does nothing, page never updates
const count = 0                       // WRONG: plain variable, not reactive
const count = ref(0)                  // RIGHT
function add() { count++ }            // WRONG: needs .value
function add() { count.value++ }      // RIGHT

// 2. [Vue warn]: Property "total" is not defined
// <p>{{ total }}</p> but total was never declared in <script setup>
const total = computed(() => price.value * qty.value)   // declare it

// 3. List shows nothing
// <li v-for="p in posts">  where posts holds the whole response, not the array
posts.value = response.data           // RIGHT: the array, not the wrapper`) + ul([
  `Read the first line of the console error. It names the variable or file, which tells you where to look.`,
]));
add('n97', `<h4>Worked example: the most common slips, fixed</h4>` + code(`
<!-- Forgot .value in script, added it in template -->
const n = ref(0);  n = 5           // WRONG
n.value = 5                        // RIGHT in <script>;  {{ n }} (no .value) in <template>

<!-- v-for without a key -->
<li v-for="t in tasks">            <!-- WRONG -->
<li v-for="t in tasks" :key="t.id">  <!-- RIGHT -->

<!-- Mustache inside an attribute -->
<img src="{{ url }}">              <!-- WRONG -->
<img :src="url">                   <!-- RIGHT -->

// Axios: forgot await / .data
const posts = axios.get(url)       // a Promise, not data
const res = await axios.get(url);  posts.value = res.data   // RIGHT`) + ul([
  `Each pair shows one wrong line and the fixed line. When your page misbehaves, compare your code against this list first.`,
]));
add('n98', `<h4>Worked example: following one symptom to a fix</h4>` + code(`
// Symptom: the table is empty but the console shows no error.
console.log(response.data)         // step 1: look at what arrived
// -> { courseInfo: [ ... ] }      // step 2: it is an OBJECT, not an array
courses.value = response.data.courseInfo   // step 3: drill into the array`) + ul([
  `Use the table to go from symptom to cause. Use ${c('console.log')} to confirm the cause. Then make the small fix.`,
]));
add('n99', `<h4>Worked example: a trap in a typo-looking line</h4>` + code(`
padding: 10px, 10px;       /* WRONG: no comma allowed */
padding: 10px 10px;        /* RIGHT */
font-weight: semi-bold;    /* WRONG: not a value */
font-weight: 600;          /* RIGHT */`) + ul([
  `These come from the provided files. Do not copy them into your answer even if the example "worked".`,
]));
add('n103', `<h4>Worked example: where to look</h4>` + code(`
// Console tab:   red errors and your console.log output
console.log('posts is', posts.value)    // see the real value at that moment
// Network tab:   was the request sent? status 200 or 404? what did it return?
// Vue devtools:  Components tab shows each ref's current value live`) + ul([
  `Console = what your code printed and what broke. Network = what the server said. Vue devtools = the current state of each component.`,
]));
done();
