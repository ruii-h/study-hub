// IS113 "what does this print?" questions. The expected output comes from running the snippet with node at build time.
import { execFileSync } from 'node:child_process';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const K = (s) => `<div class="t-code"><div class="t-code-header"><span>js</span></div><div class="t-code-body" tabindex="0">${esc(s)}</div></div>`;
const ASK = 'What is printed by <code>console.log</code>? Type each line of output on its own line.';
const T = (code, note) => {
  const out = execFileSync(process.execPath, ['-e', code], { encoding: 'utf8' }).replace(/\r/g, '').replace(/\n+$/, '');
  return [ASK + K(code), [out], note, 'out'];
};

export const fill = {
  3: [
    T('console.log("5" + 3);\nconsole.log("5" - 3);', '`+` joins when one side is a string; `-` converts to numbers.'),
    T('console.log(7 % 3);\nconsole.log(2 ** 3);', '`%` is the remainder and `**` is the power.'),
    T('console.log(true + true);\nconsole.log(" " + 0 + 1);', 'true counts as 1; once a string is involved, `+` keeps joining.'),
    T('let n = 0;\nfor (let i = 0; i < 5; i++) {\n  if (i === 2) continue;\n  if (i === 4) break;\n  n += i;\n}\nconsole.log(n);', 'It adds 0, 1 and 3.'),
  ],
  4: [
    T('const s = "Hello World";\nconsole.log(s.slice(0, 4));\nconsole.log(s.indexOf("o"));', 'The slice stops before index 4; the first "o" is at index 4.'),
    T('const a = [1, 2, 3];\na.push(4);\na.shift();\nconsole.log(a.join("-"));', 'push adds at the end, shift removes the first.'),
    T('const x = { n: 1 };\nconst y = x;\ny.n = 5;\nconsole.log(x.n);', 'Both names refer to one object.'),
  ],
  5: [
    T('console.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");', 'The timer callback waits for the current code to finish.'),
    T('function twice(f, v) { return f(f(v)); }\nconsole.log(twice((x) => x * 3, 2));', '2 becomes 6, then 18.'),
  ],
  9: [
    T('async function f() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nf();\nconsole.log(3);', 'The function runs up to await, the caller continues, then the rest runs.'),
    T('Promise.resolve("ok").then((v) => console.log(v));\nconsole.log("first");', 'then handlers run after the current code.'),
  ],
};
