// Adds the "Finals" chapter (group 'Finals', Exam toolkit) to tools/wad2/data-before-q.json. Re-runnable (ids f1, f2 are replaced).
import fs from 'fs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
D.THEORY = D.THEORY.filter((t) => !/^f[12]$/.test(t.id));
const co = (k, h) => `<div class="callout ${k}"><p>${h}</p></div>`;
const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ul = (a) => `<ul class="t-rule-list">${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
D.THEORY.push({
  id: 'f1', group: 'Finals', title: 'Paper format, marks and strategy', subtitle: 'What the finals look like and where to spend your time',
  html:
    `<h3>The paper</h3>` +
    tbl(['Part', 'Questions', 'Marks each', 'Total'], [
      ['<strong>Close-ended</strong> (multiple-choice, multi-select, fill in the blanks, etc.)', '20', '2', '40'],
      ['<strong>Open-ended</strong> (a big text box where you type many lines of code)', '4', '10', '40'],
    ]) +
    `<div class="callout warning"><p><strong>Multi-select:</strong> some close-ended questions have more than one right answer, so read <em>every</em> option. Equivalent syntax counts as the same answer, for example <code>:src</code> is the same as <code>v-bind:src</code>, and <code>@click</code> is the same as <code>v-on:click</code>.</p></div>` +
    `<h3>What each part tests</h3>` +
    ul([
      '<strong>Bootstrap</strong> appears only in the first 20 (close-ended) questions. It is never an open-ended question.',
      '<strong>Open-ended</strong> means typing real code. It is not as long as the lab test, but it is similar to the weekly exercises.',
      '<strong>Testing</strong> needs no code. Know the theory, <code>describe</code> &rarr; <code>it</code> &rarr; <code>expect</code> and the matchers.',
      '<strong>Marking is by hand.</strong> A small syntax slip can be overlooked, but do not let the code get too jarring.',
    ]) +
    `<h3>Be strategic</h3>` +
    tbl(['Topic', 'How it goes', 'Plan'], [
      ['Vue', 'Much easier than the CSS questions, and a lot of marks', 'Do these first'],
      ['Axios', 'A lot of marks and easy', 'Do these first'],
      ['Bootstrap', 'Only in the first 20 questions', 'Quick marks in the close-ended part'],
      ['Testing', 'Theory only, no code', 'Quick marks in the close-ended part'],
      ['CSS', 'The hardest', '<strong>Last priority</strong>'],
    ]) +
    co('tip', 'You do not need to complete every question. Collect the Vue and Axios marks first, then spend what is left on CSS.'),
});
D.THEORY.push({
  id: 'f2', group: 'Finals', title: 'What to be able to write: CSS and testing', subtitle: 'The topics the finals briefing named',
  html:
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
    `<h3>Testing basics</h3>` +
    ul(['Theory about testing.', '<code>describe</code> &rarr; <code>it</code> &rarr; <code>expect</code>.', 'Matchers (below).']) +
    tbl(['Matcher', 'What it checks'], [
      ['<code>toBe()</code>', 'Exact equality (<code>Object.is</code>) for primitives, or exact reference identity for objects'],
      ['<code>toEqual()</code>', 'Deep equality of objects and arrays (contents, not identity)'],
      ['<code>toBeTruthy()</code> / <code>toBeFalsy()</code>', 'Whether a value evaluates to true or false in a boolean context'],
      ['<code>toHaveLength()</code>', 'The <code>.length</code> of a string or array'],
      ['<code>toContain()</code>', 'Whether an array or string contains an item or substring'],
    ]),
});
fs.writeFileSync(F, JSON.stringify(D));
console.log('THEORY', D.THEORY.length);
