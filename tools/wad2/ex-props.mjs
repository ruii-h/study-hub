// Notes on defineProps syntax, named slots and prop binding direction, added to n60 (Components). Re-runnable.
import { code, ul, tbl, co, c, start } from './ex-lib.mjs';
const { add, done } = start('props');

add('n60',
  `<h3>Take note: the two ways to write defineProps</h3>` +
  code(`
// 1. Array of names: works, but no type checking and no defaults
const props = defineProps(['name', 'price'])

// 2. Object: each prop name maps to its type (checked at runtime)
const props = defineProps({ name: String, price: Number })`) +
  ul([
    `The <strong>array</strong> form only declares the names. Vue accepts anything, so ${c('price="1000"')} (a string) and ${c(':price="1000"')} (a number) both go through.`,
    `The <strong>object</strong> form also checks the type. If you pass the wrong type, Vue prints a warning in the console (the page still renders).`,
    `Both are valid, so ${c("defineProps(['name', 'price'])")} is not a mistake just because it has no types.`,
  ]) +
  `<p><strong>Invalid forms.</strong> ${c('defineProps')} needs <strong>either</strong> an array of strings <strong>or</strong> an object that maps each name to a definition. Nothing else works:</p>` +
  tbl(['Written', 'Valid?', 'Why'], [
    [c("defineProps(['level'])"), 'Yes', 'array of strings'],
    [c('defineProps({ level: Number })'), 'Yes', 'object: name maps to a type'],
    [c('defineProps({ level })'), 'No', 'shorthand makes the key <em>level</em> equal to a <em>variable</em> called level, not a type'],
    [c("defineProps('level')"), 'No', 'a bare string, not an array'],
    [c("defineProps(('level'))"), 'No', 'the extra brackets change nothing; it is still a bare string'],
  ]),
  'Static vs dynamic:');

add('n60',
  `<h3>Take note: which side of <code>:title="title"</code> is which</h3>` +
  code(`
<!-- Parent (q5.vue) -->
<script setup>
const title = 'Vue 3'                     // a variable in the PARENT
</script>
<template>
  <Book :title="title" />
</template>

<!-- Child (Book.vue) -->
<script setup>
defineProps(['title'])                    // the prop NAME the child declares
</script>
<template><h3>{{ title }}</h3></template>`) +
  tbl(['Part', 'Where it comes from', 'Who owns it'], [
    [c(':title'), 'the <strong>prop name</strong> declared by defineProps in the child', 'child (Book.vue)'],
    [c('="title"'), 'the <strong>variable</strong> (or expression) in the parent script', 'parent (q5.vue)'],
  ]) +
  co('tip', 'Left of the equals sign = the name the <strong>child</strong> asked for. Right of the equals sign = the value the <strong>parent</strong> supplies. They can be different: <code>:title="bookName"</code> is fine, as long as the child declared <code>title</code>.'),
  'Props flow <strong>one way</strong>');

add('n60',
  `<h3>Take note: where a named slot gets its data</h3>` +
  `<p>Slots work in the <strong>opposite direction</strong> to props. With props the child receives data and shows it. With slots the <strong>parent</strong> evaluates its own variables and sends finished HTML into the child's <code>&lt;slot&gt;</code> holes.</p>` +
  code(`
<!-- Book.vue: has NO data of its own, only holes and a layout -->
<template>
  <div class="book">
    <slot name="title"></slot>
    <slot name="author"></slot>
  </div>
</template>

<!-- q5.vue (parent): owns author and title -->
<script setup>
import Book from './Book.vue'
const author = 'Jane'
const title = 'Vue 3'
</script>
<template>
  <Book>
    <template #author><h3 style="color:red">{{ author }}</h3></template>
    <template #title><h3>{{ title }}</h3></template>
  </Book>
</template>`) +
  ul([
    `<strong>Why it renders without data in Book.vue:</strong> ${c('{{ author }}')} is evaluated in <strong>q5.vue</strong>, because that is where the template was written. Only the resulting HTML is handed over.`,
    `<strong>Order:</strong> the parent wrote author first, but the child's layout puts the title slot first. <strong>The child decides the order and the wrapper</strong>, the parent only fills the holes.`,
    `<strong>Why keep Book.vue at all:</strong> in a real app it holds the shared layout, styling and structure (borders, spacing, order), so every book looks the same wherever it is used.`,
    `${c('#title')} is shorthand for ${c('v-slot:title')}.`,
  ]) +
  `<p><strong>Props or slots for Book?</strong> Both are valid; choose by who controls the markup.</p>` +
  code(`
<!-- Props: the child builds the HTML, the parent passes plain data -->
<Book :author="author" :title="title" />

<!-- Slots: the parent supplies the HTML, the child supplies the wrapper -->
<Book>
  <template #title>{{ title }}</template>
  <template #author>{{ author }}</template>
</Book>`) +
  tbl(['', 'Props', 'Named slots'], [
    ['Parent passes', 'plain data (strings, numbers, objects)', 'ready-made HTML'],
    ['Who writes the inner markup', 'child', 'parent'],
    ['Use when', 'the child always shows the data the same way', 'the parent needs to put different elements (a button, a link, bold text) inside a fixed layout'],
  ]),
  'Use a slot when the parent should decide');

done();
