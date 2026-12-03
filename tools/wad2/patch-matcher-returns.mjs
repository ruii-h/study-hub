// 15.5: show what each expect() receives, and that matchers return no true/false. Re-runnable.
import fs from 'node:fs';
const file = new URL('./data.json', import.meta.url);
const raw = fs.readFileSync(file, 'utf8');
const d = JSON.parse(raw);
const l = d.THEORY.find((x) => x.id === 'w10g');
if (!l.html.includes('data-ret')) {
  const start = l.html.indexOf('<table>');
  const end = l.html.indexOf('</table>', start);
  let t = l.html.slice(start, end);
  const got = [
    ['<code>add(2,3)</code> returns <code>5</code> (number)', 'passes'],
    ['<code>makeStudent(…)</code> returns an object', 'passes'],
    ['whatever <code>isValidUsername("jacky")</code> returns, such as <code>true</code>', 'passes'],
    ['the array itself, length <code>3</code>', 'passes'],
    ['<code>modules</code> is an array such as <code>["IS216","IS210"]</code>, not a boolean', 'passes'],
    ['a function, which <code>expect</code> calls; <code>divide</code> throws an error', 'passes'],
    ['<code>square(5)</code> returns <code>25</code> (number)', 'passes'],
    ['<code>email</code> is a string such as <code>"a@example.com"</code>', 'passes'],
    ['<code>user</code> is an object such as <code>{ age: 20 }</code>', 'passes'],
    ['<code>add(2,2)</code> returns <code>4</code> (number)', 'passes'],
  ];
  let i = -1;
  t = t.replace(/<tr>[\s\S]*?<\/tr>/g, (row) => {
    i++;
    if (i === 0) return row.replace('</tr>', '<th>What <code>expect()</code> gets</th></tr>');
    return row.replace('</tr>', `<td>${got[i - 1][0]}</td></tr>`);
  });
  if (i !== got.length) throw new Error('row count ' + i);
  t = t.replace('whether the value is truthy or falsy in a boolean context', 'passes if the value is truthy / falsy');
  const note = '<div class="t-callout" data-ret><p><strong>A matcher does not return <code>true</code> or <code>false</code>.</strong> It returns nothing (<code>undefined</code>). If the check holds, the test carries on silently; if not, it <strong>throws an error</strong> and the test fails.</p></div>'
    + '<div class="t-code"><div class="t-code-header"><span>javascript</span></div><div class="t-code-body" tabindex="0">const modules = [\'IS216\', \'IS210\']\n\n// plain JavaScript: returns true\nmodules.includes(\'IS216\')\n\n// passes: returns undefined\nexpect(modules).toContain(\'IS216\')\n\n// fails: throws an error\nexpect(modules).toContain(\'IS999\')</div></div>';
  l.html = l.html.slice(0, start) + t + l.html.slice(end);
  l.html = l.html.slice(0, start) + note + l.html.slice(start);
  const indent = /\n( +)"/.exec(raw)?.[1].length;
  fs.writeFileSync(file, JSON.stringify(d, null, indent) + (raw.endsWith('\n') ? '\n' : ''));
}
