// Fails if CSS that should be shared is duplicated:
//  - the same rule in two course stylesheets, or
//  - a course / guide-default / bpas rule that is already in src/course/guide-base.css (loaded for every course).
// Shared rules belong in src/course/guide-base.css so a fix lands in every course.
import fs from 'fs'; import postcss from 'postcss';
const norm = (n) => n.toString().replace(/\s+/g, ' ').trim();
const nodes = (f) => postcss.parse(fs.readFileSync(f, 'utf8')).nodes.filter((n) => n.type !== 'comment').map(norm);
const ids = fs.readdirSync('src/courses').filter((d) => fs.existsSync(`src/courses/${d}/style.css`));
const base = new Set(nodes('src/course/guide-base.css'));
let bad = 0;
for (const f of ['src/course/guide-default.css', ...ids.map((id) => `src/courses/${id}/style.css`)]) {
  for (const k of nodes(f)) if (base.has(k)) { bad++; if (bad < 16) console.log(`${f} repeats guide-base.css:`, k.slice(0, 100)); }
}
const where = new Map();
for (const id of ids.filter((d) => d !== 'bpas')) for (const k of nodes(`src/courses/${id}/style.css`)) (where.get(k) || where.set(k, new Set()).get(k)).add(id);
for (const [k, s] of where) if (s.size > 1) { bad++; console.log([...s].join('+'), k.slice(0, 100)); }
console.log(bad ? `${bad} rule(s) are duplicated: move them to src/course/guide-base.css` : 'ok: no CSS duplicated across courses');
process.exit(bad ? 1 : 0);
