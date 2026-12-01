import fs from 'fs'; import { splitBlocks, brief } from './blocks.mjs';
const W = JSON.parse(fs.readFileSync('tools/wad2/data-before-q.json', 'utf8')).THEORY;
for (const id of process.argv.slice(2)) { const t = W.find((x) => x.id === id); console.log('\n## ' + id + ' ' + brief(t.title)); splitBlocks(t.html).forEach((b, i) => console.log(i + ' <' + (/^<(\w+)/.exec(b) || [])[1] + '> ' + brief(b))); }
