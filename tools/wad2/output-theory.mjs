// Adds "what the page renders" blocks under the Week 6 component examples (n60). Re-runnable (marker data-o).
import fs from 'fs';
import { splitBlocks } from './blocks.mjs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const t = D.THEORY.find((x) => x.id === 'n60');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const blk = (key, lead, code) => `<p data-o="${key}">${lead}</p><pre class="code"><code>${esc(code)}</code></pre>`;
function add(key, needle, lead, code) {
  if (t.html.includes(`data-o="${key}"`)) return;
  const B = splitBlocks(t.html), i = B.findIndex((b) => /^<pre/.test(b) && b.includes(esc(needle)));
  if (i < 0) { console.log('skip', key); return; }
  B.splice(i + 1, 0, blk(key, lead, code)); t.html = B.join('\n');
}
add('def', '<ButtonCounter />', '<strong>What the page renders</strong>: each <code>&lt;ButtonCounter /&gt;</code> is a separate copy with its own <code>count</code>:', `<button>You clicked me 0 times.</button>    <!-- from <ButtonCounter /> -->
<button>You clicked me 0 times.</button>    <!-- from <button-counter />: a second, independent copy -->

<!-- click the first one twice: -->
<button>You clicked me 2 times.</button>
<button>You clicked me 0 times.</button>    <!-- unchanged: every copy has its own count -->`);
add('props', 'defineProps([', '<strong>What the page renders</strong>: one <code>&lt;h3&gt;</code> per <code>&lt;Product&gt;</code> tag, each with its own props:', `<!-- parent -->
<Product name="iPhone" price="1000" />
<Product name="Samsung" price="900" />

<!-- rendered page: the child template is stamped out once per tag -->
<h3>Product: iPhone | Price: 1000</h3>
<h3>Product: Samsung | Price: 900</h3>

// inside the child, for the first copy:
// props.name   -> "iPhone"
// props.price  -> "1000"   (a string, because it was written price="1000" without a colon)`);
add('dyn', 'prod: Object', '<strong>What the page renders</strong>: the array has several items, so <code>v-for</code> makes <strong>several</strong> <code>&lt;Product&gt;</code> components, and each one gets its own <code>prod</code>:', `// parent
const products = ref([
  { id: 1, name: 'iPhone' },
  { id: 2, name: 'Samsung' },
  { id: 3, name: 'Oppo' }
])

// v-for runs 3 times -> 3 child components, 3 <h3> in the page:
// copy 1: prod = { id: 1, name: 'iPhone' }   -> <h3>1 : iPhone</h3>
// copy 2: prod = { id: 2, name: 'Samsung' }  -> <h3>2 : Samsung</h3>
// copy 3: prod = { id: 3, name: 'Oppo' }     -> <h3>3 : Oppo</h3>

products.value.push({ id: 4, name: 'Pixel' })
// a 4th copy appears: <h3>4 : Pixel</h3>`);
add('slot', '<AlertBox>', '<strong>What the page renders</strong>: the parent\'s content is dropped into the child\'s <code>&lt;slot&gt;</code>:', `<!-- AlertBox with the default slot -->
<div class="alert alert-warning">This is a cool book: check it out!</div>

<!-- Book with named slots (author = "Jane", title = "Vue 3") -->
<div>
  <h3 style="color:red">Jane</h3>     <!-- went into <slot name="author"> -->
  <h3>Vue 3</h3>                      <!-- went into <slot name="title"> -->
</div>`);
add('emit', 'defineEmits([', '<strong>What happens</strong> when the user clicks each button (the child sends, the parent changes its own data):', `const fontSize = ref(1)               // parent data, starts at 1

// click "Enlarge text" in a child:
//   child:  $emit('enlarge', 0.1)
//   parent: onEnlarge(0.1)  ->  fontSize.value = 1.1
// click "Shrink text":
//   child:  emit('shrink', { amount: 0.1 })
//   parent: onShrink({ amount: 0.1 })  ->  fontSize.value = 1.0

// the child never touches fontSize: it only announces what happened`);
fs.writeFileSync(F, JSON.stringify(D));
