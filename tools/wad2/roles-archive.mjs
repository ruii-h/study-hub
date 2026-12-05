// Code Archive (tools/wad2/code-new.json): under each component file, says whether it is the PARENT or the CHILD,
// which props it receives, which events it sends up, and who uses it. Re-runnable (marker data-r; the old note is replaced).
import fs from 'fs';
import { splitBlocks } from './blocks.mjs';
const F = 'tools/wad2/code-new.json';
const N = JSON.parse(fs.readFileSync(F, 'utf8'));
const un = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const C = (s) => `<code>${s.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`;
const pascal = (k) => k.replace(/(^|-)([a-z])/g, (m, a, c) => c.toUpperCase());
const files = [];
for (const e of N) {
  if (!/^cq-w\d+/.test(e.id)) continue;
  const week = /^cq-(w\d+)/.exec(e.id)[1];
  const B = splitBlocks(e.html).filter((b) => !/^<p data-r="1"/.test(b));
  e.B = B;
  B.forEach((b, i) => {
    const m = /^<h4 class="file"[^>]*>[\s\S]*?<code>([^<]+\.vue)<\/code><\/h4>/.exec(b); if (!m) return;
    let j = i + 1; while (B[j] && !/^<pre|^<h4/.test(B[j])) j++;
    const code = B[j] && /^<pre/.test(B[j]) ? un(B[j]) : '';
    const name = m[1].split('/').pop().replace('.vue', '');
    const dp = /defineProps\(\s*(\[[^\]]*\]|\{[\s\S]*?\}\s*\))/.exec(code);
    const props = dp ? [...new Set([...dp[1].matchAll(/['"`]([\w-]+)['"`]\s*[,\]]|(\w+)\s*:/g)].map((x) => x[1] || x[2]).filter((x) => x && !['type', 'required', 'default'].includes(x)))] : [];
    const de = /defineEmits\(\s*\[([^\]]*)\]/.exec(code);
    const emits = [...new Set([...(de ? [...de[1].matchAll(/['"`]([\w:-]+)['"`]/g)].map((x) => x[1]) : []), ...[...code.matchAll(/\$?emit\(\s*['"`]([\w:-]+)['"`]/g)].map((x) => x[1])])];
    const named = [...code.matchAll(/<slot\s+name=['"`]?(\w+)/g)].map((x) => x[1]);
    const slot = /<slot/.test(code);
    // local import name -> file basename; a child is a component that is imported AND used as a tag in this file
    const imp = {}; for (const x of code.matchAll(/import\s+(\w+)\s+from\s+['"][^'"]*?([\w-]+)\.vue['"]/g)) imp[x[1]] = x[2];
    const tpl = code.slice(code.indexOf('<template>'));
    const kids = [...new Set(Object.entries(imp).filter(([loc]) => new RegExp('<(' + loc + '|' + loc.replace(/([A-Z])/g, (c, k, o) => (o ? '-' : '') + c.toLowerCase()) + ')[\\s>/]').test(tpl)).map(([, base]) => base))];
    const listens = {}; for (const [loc, base] of Object.entries(imp)) { const t = new RegExp('<' + loc + '\\b([\\s\\S]*?)/?>', 'g'); for (const x of tpl.matchAll(t)) for (const ev of x[1].matchAll(/(?:@|v-on:)([\w:-]+)/g)) (listens[base] ||= new Set()).add(ev[1]); }
    files.push({ e, week, i, name, props, emits, slot, named, kids, listens });
  });
}
const kidNames = new Set(files.flatMap((f) => f.kids));
for (const f of files) {
  const parents = [...new Set(files.filter((x) => x !== f && x.week === f.week && x.kids.includes(f.name)).map((x) => x.name + '.vue'))];
  const isChild = f.props.length || f.emits.length || f.slot || kidNames.has(f.name);
  const kids = f.kids.filter((k) => files.some((x) => x.week === f.week && x.name === k) || true);
  if (!isChild && !kids.length) continue;
  const p = [];
  if (isChild && kids.length) p.push('<strong>Child and parent.</strong> A child of ' + (parents.map(C).join(', ') || 'the view that imports it') + ' and the parent of ' + kids.map((k) => C(k + '.vue')).join(', ') + '.');
  else if (isChild) p.push('<strong>Child component.</strong> ' + (parents.length ? 'The parent is ' + parents.map(C).join(', ') + '.' : 'No file in the course archive uses it yet; any view that imports it becomes its parent.'));
  else p.push('<strong>Parent component.</strong> Imports and uses the child ' + kids.map((k) => C(k + '.vue')).join(', ') + '.');
  if (f.props.length) p.push('Props it <strong>receives</strong> from the parent: ' + f.props.map(C).join(', ') + '.');
  if (f.emits.length) p.push('Events it <strong>sends up</strong> to the parent: ' + f.emits.map(C).join(', ') + '.');
  if (f.slot) p.push('Its ' + (f.named.length ? 'named slots ' + f.named.map(C).join(', ') : 'slot ' + C('<slot>')) + ' shows whatever the parent writes between its tags.');
  const lis = Object.entries(f.listens).filter(([, s]) => s.size).map(([k, s]) => C(k + '.vue') + ' (' + [...s].map(C).join(', ') + ')');
  if (lis.length) p.push('Events it <strong>listens</strong> for from its children: ' + lis.join(', ') + '.');
  f.role = `<p data-r="1">${p.join(' ')}</p>`;
}
for (const e of N) {
  if (!e.B) continue;
  const mine = files.filter((f) => f.e === e && f.role).sort((a, b) => b.i - a.i);
  mine.forEach((f) => e.B.splice(f.i + 1, 0, f.role));
  e.html = e.B.join('\n'); delete e.B;
}
fs.writeFileSync(F, JSON.stringify(N));
console.log(files.filter((f) => f.role).map((f) => f.e.id + ' ' + f.name + ': ' + f.role.replace(/<[^>]+>/g, '')).join('\n'));
