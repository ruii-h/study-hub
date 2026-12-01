// The v-for example had <li> outside any <ul> and used an undeclared `items`. Rewrites it as valid HTML. Re-runnable.
import fs from 'fs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const t = D.THEORY.find((x) => x.id === 'n57');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const code = `<script setup>
import { ref } from 'vue'
const items1 = ref(['a', 'b', 'c'])
const items2 = ref([{ message: 'Foo' }, { message: 'Bar' }])
const items = ref([{ msg: 'One' }, { msg: 'Two' }])
const range = ref(10)
const object = ref({ title: 'Foo', author: 'Bar', isbn: '12236' })
</script>

<template>
  <!-- array, with an optional index -->
  <ul>
    <li v-for="(item, idx) in items1">{{ idx }} - {{ item }}</li>
  </ul>

  <!-- array of objects -->
  <ul>
    <li v-for="item in items2">{{ item.message }}</li>
  </ul>

  <!-- integer: repeats 1..10 -->
  <span v-for="n in range">{{ n }} &nbsp;</span>

  <!-- object: ORDER = value, name, index -->
  <ul>
    <li v-for="(value, name, index) in object">{{ index }}. {{ name }}: {{ value }}</li>
  </ul>

  <!-- block of several elements per item -->
  <ul>
    <template v-for="item in items">
      <li>{{ item.msg }}</li>
      <li class="divider">==========</li>
    </template>
  </ul>
</template>
`;
const re = /(<pre class="code"><code>)&lt;script setup&gt;\nconst items1[\s\S]*?(<\/code><\/pre>)/;
if (re.test(t.html)) t.html = t.html.replace(re, (m, a, b) => a + esc(code) + b);
else console.log('not found');
fs.writeFileSync(F, JSON.stringify(D));
