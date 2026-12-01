// Component tests (w10h): explain mount, wrapper, props and why the test passes score straight in. Re-runnable (marker data-te).
import fs from 'fs';
import { splitBlocks } from './blocks.mjs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const t = D.THEORY.find((x) => x.id === 'w10h');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const code = (s) => `<pre class="code"><code>${esc(s)}</code></pre>`;
const C = (s) => `<code>${s.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`;
const ul = (a) => '<ul>' + a.map((x) => '<li>' + x + '</li>').join('') + '</ul>';
if (!t.html.includes('data-te="1"')) {
  const B = splitBlocks(t.html);
  const k = B.findIndex((b) => /^<h3>Worked example/.test(b));
  const head = [
`<p data-te="1">In a Vue app a component is a “unit”, so a <strong>component test</strong> is unit testing, usually done by the developer who wrote the component <code>[Wk10b slides]</code>. A component test <strong>creates a real copy of one component in memory</strong>, gives it some props, then checks what it shows on screen.</p>`,
`<h4>The component being tested</h4>`,
`<p>${C('StudentGrade.vue')} takes one prop, ${C('score')}, and shows a letter grade, in green for A, B and C and red for F:</p>`,
code(`<script setup>
import { computed } from 'vue'
const props = defineProps({ score: Number })      // the child's only input

const letterGrade = computed(() => {
  if (props.score >= 80) return 'A'
  if (props.score >= 70) return 'B'
  if (props.score >= 60) return 'C'
  return 'F'
})
const gradeColor = computed(() => letterGrade.value === 'F' ? 'red' : 'green')
</script>

<template>
  <div :style="{ color: gradeColor }">Grade: {{ letterGrade }}</div>
</template>`),
`<h4>The test, line by line</h4>`,
code(`import { mount } from '@vue/test-utils'                 // mount comes from Vue Test Utils
import { describe, it, expect } from 'vitest'            // test words come from Vitest
import StudentGrade from '../StudentGrade.vue'           // the component under test

describe('StudentGrade', () => {                         // a group of related tests
  it('displays grade A when score is 85', () => {        // one test: its name says what should happen
    const wrapper = mount(StudentGrade, { props: { score: 85 } })   // 1. build the component with score = 85
    expect(wrapper.text()).toContain('Grade: A')                    // 2. check the text it shows
  })
  it('uses red text for failing grades', () => {
    const wrapper = mount(StudentGrade, { props: { score: 45 } })   // a new, separate copy with score = 45
    expect(wrapper.attributes('style')).toContain('red')            // 3. check the inline style
  })
})`),
`<h4>The new words</h4>`,
`<table><tr><th>Word</th><th>What it means</th></tr>` +
`<tr><td>${C('mount(Component, options)')}</td><td>Creates a <strong>real copy</strong> of the component in a fake browser (jsdom), runs its script and renders its template. It is like Vue putting the component on a page, but nothing is shown on screen.</td></tr>` +
`<tr><td>${C('{ props: { score: 85 } }')}</td><td>The <strong>options</strong> you give ${C('mount')}. ${C('props')} is the values the parent would normally pass in.</td></tr>` +
`<tr><td>${C('wrapper')}</td><td>What ${C('mount')} returns: a <strong>handle on the mounted component</strong>. It is not the component itself; it is a helper object with methods for looking inside it (${C('.text()')}, ${C('.attributes()')}, ${C('.findAll()')}, ${C('.trigger()')}) .</td></tr>` +
`<tr><td>${C('wrapper.text()')}</td><td>All the text the user would see, as one string: ${C('"Grade: A"')}.</td></tr>` +
`<tr><td>${C('expect(x).toContain(y)')}</td><td>Passes if the string ${C('x')} includes ${C('y')}. ${C('expect')} says what you are checking, ${C('toContain')} says how.</td></tr>` +
`<tr><td>${C('describe')} / ${C('it')}</td><td>${C('describe')} groups tests; each ${C('it')} is one test, named as a sentence.</td></tr></table>`,
`<h4>Why does the test already have <code>score: 85</code>? Does the child not wait for a parent?</h4>`,
ul([
  'In the real app the <strong>parent</strong> passes ' + C('score') + ' when it creates the child, so the child never waits either: a component reads its props the moment it is created.',
  'In a unit test we test the child <strong>alone</strong>, so there is <strong>no parent</strong>. The test <strong>plays the parent</strong>, and the ' + C('props') + ' option of ' + C('mount') + ' is where it hands the value over.',
  'That is also why each ' + C('it') + ' calls ' + C('mount') + ' again: one test, one fresh copy with exactly the props that test needs. Score ' + C('85') + ' gives grade A; a separate copy with ' + C('45') + ' gives F.',
  'Because the child is tested alone, a failing test points at ' + C('StudentGrade') + ' and not at ' + C('StudentProfile') + ' (the parent). Testing them together is an <strong>integration test</strong>.']),
`<p>What each copy holds after mounting:</p>`,
code(`mount(StudentGrade, { props: { score: 85 } })
// props.score       -> 85
// letterGrade       -> 'A'
// gradeColor        -> 'green'
// wrapper.text()    -> 'Grade: A'

mount(StudentGrade, { props: { score: 45 } })
// props.score       -> 45
// letterGrade       -> 'F'
// gradeColor        -> 'red'
// wrapper.attributes('style')  -> 'color: red;'`),
  ];
  B.splice(0, k, ...head);
  t.html = B.join('\n');
}
fs.writeFileSync(F, JSON.stringify(D));
