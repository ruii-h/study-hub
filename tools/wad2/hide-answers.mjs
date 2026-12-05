// Past lab papers: puts each part's model answer (and its traps and solution file) inside a "Model answer" reveal,
// so the "Show solutions" switch works there like everywhere else. Used by build.mjs; also re-runnable on data.json.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export function hideAnswers(html) {
  const parts = html.split('<div class="t-section reveal">');
  return parts.map((s, i) => {
    if (!i || s.includes('<details class="model">')) return s;
    let a = s.indexOf('<div class="t-callout success">'); if (a < 0) a = s.indexOf('<h4>'); if (a < 0) return s;
    let b = s.indexOf('<p class="use">', a); if (b < 0) b = s.lastIndexOf('</div>');
    return s.slice(0, a) + '<details class="model"><summary>Model answer</summary><div class="ma">' + s.slice(a, b) + '</div></details>' + s.slice(b);
  }).join('<div class="t-section reveal">');
}
export const LAB_META = (n) => `📚 ${n} parts · try each one, then open its model answer`;

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const F = 'src/courses/wad2/data.json';
  const raw = fs.readFileSync(F, 'utf8'), D = JSON.parse(raw);
  for (const m of D.mocks.filter((x) => x.grp === 'Past lab papers')) { m.html = hideAnswers(m.html); m.meta = LAB_META(m.count); }
  fs.writeFileSync(F, JSON.stringify(D, null, /\n( +)"/.exec(raw)?.[1].length) + (raw.endsWith('\n') ? '\n' : ''));
}
