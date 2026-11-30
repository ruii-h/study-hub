// One-shot: pulls PRACTICE (past papers, challenges, walkthrough, self-checks) and EX (past-paper question index) out of the standalone WAD2 page.
// Usage: node tools/wad2/extract-practice.mjs "<path to wad2 html>"   -> tools/wad2/practice-src.json (read by tools/wad2/build.mjs)
import fs from 'fs';
const html = fs.readFileSync(process.argv[2], 'utf8').split('\n');
const out = {};
for (let i = 100; i < html.length; i++) { const m = /^const (PRACTICE|EX)=([\[{][\s\S]*);\s*$/.exec(html[i]); if (m) out[m[1]] = eval('(' + m[2] + ')'); }
fs.writeFileSync('tools/wad2/practice-src.json', JSON.stringify(out));
console.log(Object.entries(out).map(([k, v]) => k + ':' + v.length).join(' '));
