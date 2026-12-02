// House rule: Vue examples use :attr, @event, #slot and keep inputs minimal (no placeholder/id when v-model is there).
// Applies to code blocks of non-archive topics (sx*). Lines that deliberately show the long form are skipped. Re-runnable.
import fs from 'fs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const KEEP = /shorthand|same as|long form|short form|equivalent|longhand|v-bind="|v-on="|=\s*:\w/i;
let n = 0;
const fixLine = (l) => {
  if (KEEP.test(l)) return l;
  let o = l;
  o = o.replace(/v-bind:/g, ':').replace(/v-on:/g, '@').replace(/v-slot:/g, '#');
  if (/v-model/.test(o)) o = o.replace(/\s+placeholder=(&quot;|")[^"&]*(&quot;|")/g, '');
  if (o !== l) n++;
  return o;
};
for (const t of D.THEORY) {
  if (/^sx/.test(t.id)) continue;
  t.html = t.html.replace(/<pre class="code"><code>[\s\S]*?<\/code><\/pre>/g, (blk) => blk.split('\n').map(fixLine).join('\n'));
}
// checkbox + label for/id -> wrapping label
const T56 = D.THEORY.find((t) => t.id === 'n56');
T56.html = T56.html.replace(/&lt;input type=(&quot;|")checkbox(&quot;|") id=(&quot;|")checkbox(&quot;|") v-model=(&quot;|")checked(&quot;|")&gt; &lt;label for=(&quot;|")checkbox(&quot;|")&gt;Checked\? \{\{ checked \}\}&lt;\/label&gt;/,
  '&lt;label&gt;&lt;input type="checkbox" v-model="checked"&gt; Checked? {{ checked }}&lt;/label&gt;');
fs.writeFileSync(F, JSON.stringify(D));
console.log('lines changed', n);
