import fs from 'fs'; import { splitBlocks } from './blocks.mjs';
const W = JSON.parse(fs.readFileSync('tools/wad2/data-before-q.json', 'utf8')).THEORY;
const [id, ...ix] = process.argv.slice(2); const B = splitBlocks(W.find((x) => x.id === id).html);
for (const i of ix) console.log('--- ' + id + '#' + i + '\n' + B[+i].replace(/<(?!\/?(code|strong|em)\b)[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 1800));
