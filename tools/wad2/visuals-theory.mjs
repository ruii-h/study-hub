// Adds data-flow diagrams to the Vue theory topics (state <-> DOM). Re-runnable: each diagram carries data-v and is added once.
import fs from 'fs';
import { splitBlocks } from './blocks.mjs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const get = (id) => D.THEORY.find((t) => t.id === id);
const n = (c, k = '') => `<span class="nd ${k}">${c}</span>`;
const a = (c, k = '') => `<span class="ar ${k}">${c}</span>`;
const row = (...x) => `<div class="row">${x.join('')}</div>`;
const step = (...x) => `<div class="row step">${x.join('')}</div>`;
const cap = (c) => `<p class="cap">${c}</p>`;
const dg = (key, title, ...rows) => `<p data-v="${key}"><em>Diagram: ${title}</em></p><div class="dg">${rows.join('')}</div>`;
/** insert diagram html after the first block containing `needle` (or before it when before=true) */
function add(id, key, needle, html, before = false) {
  const t = get(id); if (t.html.includes(`data-v="${key}"`)) return;
  const B = splitBlocks(t.html), i = B.findIndex((b) => b.includes(needle));
  if (i < 0) { console.log('skip', id, key); return; }
  B.splice(before ? i : i + 1, 0, html); t.html = B.join('\n');
}
// n53 had its v-else-if explanation pasted four times; keep the first
{ const t = get('n53'), B = splitBlocks(t.html), seen = new Set(); t.html = B.filter((b) => { if (b.length < 60) return true; if (seen.has(b)) return false; seen.add(b); return true; }).join('\n'); }

add('n52', 'flow', 'Directives are attributes', dg('flow', 'which way does the data travel?',
  row(n('script: your <code>ref</code> variables', 'sv'), a('{{ }} and v-bind →'), n('what the page shows', 'ok')),
  row(n('script: your <code>ref</code> variables', 'sv'), a('← v-on (@click, @input)'), n('what the user does', 'ok')),
  row(n('script: your <code>ref</code> variables', 'sv'), a('⇄', 'two'), n('<code>v-model</code> on an input', 'ok')),
  row(n('script: array', 'sv'), a('v-for →'), n('one element per item', 'ok')),
  row(n('script: true / false', 'sv'), a('v-if →'), n('element exists or not', 'ok'))));

add('n51', 'mustache', '[wk4 Example2.vue', dg('mustache', '{{ }} shows the variable as text',
  row(n('<code>name = ref("Ann")</code>', 'sv'), a('{{ name }} →'), n('page shows <b>Ann</b>', 'ok')),
  step(n('<code>name.value = "Bo"</code>', 'sv'), a('Vue notices →'), n('page now shows <b>Bo</b>', 'ok'))));

add('n54', 'bind', '[wk4 Ex2.vue solution]', dg('bind', 'v-bind is one-way: the variable decides the attribute',
  cap('1 · the variable fills the attribute'),
  row(n('<code>imageUrl = "cat.png"</code>', 'sv'), a(':src="imageUrl" →'), n('<code>&lt;img src="cat.png"&gt;</code>', 'ok')),
  cap('2 · change the variable and the attribute follows'),
  row(n('<code>imageUrl.value = "dog.png"</code>', 'sv'), a('Vue updates →'), n('<code>&lt;img src="dog.png"&gt;</code>', 'ok')),
  cap('3 · the page never changes the variable'),
  row(n('the user clicks the image', 'q'), a('✕ nothing flows back'), n('<code>imageUrl</code> stays "dog.png"', 'sv'))));

add('n54', 'bool', '[wk4 Example6.vue', dg('bool', 'a boolean attribute is present or absent',
  row(n('<code>isLoading = true</code>', 'sv'), a(':disabled="isLoading" →'), n('<code>&lt;button disabled&gt;</code> greyed out', 'ok')),
  row(n('<code>isLoading = false</code>', 'sv'), a(':disabled="isLoading" →'), n('<code>&lt;button&gt;</code> attribute is <b>gone</b>', 'ok'))));

add('n54', 'class', 'Static and bound classes merge', dg('class', ':class adds a class only while its condition is true',
  row(n('<code>isError = true</code>', 'sv'), a(':class="{ \'text-danger\': isError } →"'), n('<code>class="text-danger"</code>', 'ok')),
  row(n('<code>isError = false</code>', 'sv'), a(':class="{ \'text-danger\': isError } →"'), n('<code>class=""</code> (class removed)', 'ok')),
  row(n('<code>class="box"</code> + <code>:class="{ on: isOn }"</code>', 'sv'), a('merge →'), n('<code>class="box on"</code>', 'ok'))), true);

add('n55', 'event', '[wk5 Example1.vue', dg('event', 'an event travels the other way: page to variable and back',
  row(n('1 · user clicks the button', 'q'), a('@click →'), n('2 · your function runs', 'sv'), a('→'), n('3 · <code>count.value++</code>', 'sv')),
  step(n('3 · <code>count</code> changed', 'sv'), a('Vue re-renders →'), n('4 · <code>{{ count }}</code> shows the new number', 'ok'))));

add('n56', 'model', '[wk5 Example4.vue]', dg('model', 'v-model is a two-way link',
  row(n('<code>name = ref("Ann")</code>', 'sv'), a('⇄', 'two'), n('input box shows <b>Ann</b>', 'ok')),
  cap('typing in the box → the variable'),
  step(n('user types "Bo"', 'q'), a('input event →'), n('<code>name.value = "Bo"</code>', 'sv'), a('→'), n('<code>{{ name }}</code> shows <b>Bo</b> everywhere', 'ok')),
  cap('script changes the variable → the box'),
  step(n('<code>name.value = ""</code> (reset button)', 'sv'), a('→'), n('the input box is empty', 'ok'))));

add('n56', 'model2', 'v-model vs', dg('model2', 'v-model is two older directives glued together',
  row(n('<code>v-model="name"</code>', 'sv'), a('means', ''), n('<code>:value="name"</code> <small>(variable → box)</small>', 'ok'), a('+'), n('<code>@input="name = $event.target.value"</code> <small>(box → variable)</small>', 'ok'))));

add('n57', 'for', '[wk5 Example7.vue', dg('for', 'v-for stamps out one element per array item',
  row(n('<code>fruits = ["Apple","Pear","Fig"]</code>', 'sv'), a('v-for="f in fruits" →'), n('<code>&lt;li&gt;Apple&lt;/li&gt;</code><br><code>&lt;li&gt;Pear&lt;/li&gt;</code><br><code>&lt;li&gt;Fig&lt;/li&gt;</code>', 'ok')),
  step(n('<code>fruits.value.push("Kiwi")</code>', 'sv'), a('Vue adds one more →'), n('<code>&lt;li&gt;Kiwi&lt;/li&gt;</code> appears at the end', 'ok')),
  step(n('remove "Pear" from the array', 'sv'), a(':key finds it →'), n('only that <code>&lt;li&gt;</code> disappears', 'ok'))));

add('n53', 'if', '[wk4 Example3.vue', dg('if', 'v-if puts the element in the page or takes it out',
  row(n('<code>loggedIn = true</code>', 'sv'), a('v-if="loggedIn" →'), n('<code>&lt;p&gt;Welcome back&lt;/p&gt;</code> <b>is in the page</b>', 'ok')),
  row(n('<code>loggedIn = false</code>', 'sv'), a('v-if="loggedIn" →'), n('the <code>&lt;p&gt;</code> is <b>not in the page at all</b>', 'q')),
  row(n('<code>v-else</code> beside it', 'sv'), a('shows instead →'), n('<code>&lt;p&gt;Please log in&lt;/p&gt;</code>', 'ok'))));

add('n50', 'ref', '[wk4examples Example2.vue', dg('ref', 'a ref is a box that Vue is watching',
  row(n('<code>count = ref(0)</code>', 'sv'), a('is really →'), n('<code>{ value: 0 }</code> a box with one slot', 'sv')),
  step(n('<code>count.value = 5</code>', 'sv'), a('Vue sees the slot change →'), n('every <code>{{ count }}</code> updates', 'ok')),
  step(n('<code>count = 5</code> (forgot .value)', 'q'), a('✕ the box is replaced, Vue loses it'), n('nothing updates', 'q'))));

fs.writeFileSync(F, JSON.stringify(D));
