// Swap .reduce() totals for plain for...of loops in the study notes. Given quiz/exam code (mocks) is left alone. Re-runnable.
import fs from 'node:fs';
const file = new URL('./data.json', import.meta.url);
const raw = fs.readFileSync(file, 'utf8');
const d = JSON.parse(raw);
const A = '(=&gt;|=>)';
const loop = (ind, list, item, add) => `${ind}  let total = 0\n${ind}  for (const ${item} of ${list}) total += ${add}\n${ind}  return total\n`;
let n = 0;
function fix(s) {
  // const x = computed(() => list.reduce((s, i) => s + expr, 0))   // comment
  s = s.replace(new RegExp(`([ \\t]*)(const \\w+[ \\t]*= computed\\(\\(\\) ${A}) ([\\w.]+)\\.reduce\\(\\((\\w+), (\\w+)\\) ${A} \\5 \\+ ([^\\n]+?), 0\\)\\)([ \\t]*//[^\\n<]*)?`, 'g'),
    (_, ind, head, _a, list, _s, item, _b, add, note) => { n++; return `${ind}${head} {${note ? '   ' + note.trim() : ''}\n${loop(ind, list, item, add)}${ind}})`; });
  // const total = items.reduce(...);   (Express server)
  s = s.replace(new RegExp(`([ \\t]*)const total = items\\.reduce\\(\\(sum, i\\) ${A} sum \\+ i\\.price \\* i\\.qty, 0\\);`, 'g'),
    (_, ind) => { n++; return `${ind}let total = 0;\n${ind}for (const i of items) total += i.price * i.qty;`; });
  // return state.items.reduce(...)   (options-style getter)
  s = s.replace(new RegExp(`([ \\t]*)return ([\\w.]+)\\.reduce\\(\\((\\w+), (\\w+)\\) ${A} \\3 \\+ ([^\\n]+?), 0\\);?`, 'g'),
    (_, ind, list, _s, item, _a, add) => { n++; return `${ind}let total = 0\n${ind}for (const ${item} of ${list}) total += ${add}\n${ind}return total`; });
  // group count (cheat sheet)
  s = s.replace(new RegExp(`(// GROUP COUNT)[ \\t]+items\\.value\\.reduce\\(\\(m, i\\) ${A} \\{ m\\[i\\.type\\] = \\(m\\[i\\.type\\] \\|\\| 0\\) \\+ 1; return m \\}, \\{\\}\\)`, 'g'),
    (_, h) => { n++; return `${h}\nconst counts = {}\nfor (const i of items.value) counts[i.type] = (counts[i.type] || 0) + 1`; });
  return s;
}
(function walk(o) {
  for (const k in o) {
    if (typeof o[k] === 'string') o[k] = fix(o[k]);
    else if (o[k] && typeof o[k] === 'object') walk(o[k]);
  }
})(d);
const indent = /\n( +)"/.exec(raw)?.[1].length;
fs.writeFileSync(file, JSON.stringify(d, null, indent) + (raw.endsWith('\n') ? '\n' : ''));
console.log('replaced', n);
const left = [];
(function walk(o) {
  for (const k in o) {
    if (typeof o[k] === 'string') for (const m of o[k].matchAll(/.{0,100}reduce.{0,100}/g)) left.push(m[0]);
    else if (o[k] && typeof o[k] === 'object') walk(o[k]);
  }
})(d);
console.log(left.join('\n'));
