// Question context for the code archive: the task wording from the lecture slides (tools/wad2/slide-q.json, built by slide-q.mjs)
import fs from 'fs';
const SQ = JSON.parse(fs.readFileSync('tools/wad2/slide-q.json', 'utf8'));
// slide text that mixes in lecture material: hand-trimmed to the actual task
const OVERRIDE = {
  '10-1': 'Write Vitest unit tests for a small <code>add</code> function: <code>add(2,3)</code> gives 5, <code>add(1,3)</code> gives 4 and <code>add(999,999)</code> gives 1998. Use <code>describe</code>, <code>it</code> and <code>expect</code>, then try the other matchers (<code>toEqual</code>, <code>toBeTruthy</code>/<code>toBeFalsy</code>, <code>toHaveLength</code>, <code>toContain</code>).',
  '10-2': 'Component tests for <code>StudentGrade</code> (a score prop shows the right letter grade in green for A, B, C or red for F) and <code>StudentProfile</code>, then an integration test that checks <code>StudentProfile</code>, <code>StudentName</code> and <code>StudentGrade</code> together. Study the three components first, run the app with <code>pnpm run dev</code>, then read <code>StudentGrade.spec.js</code>.',
  '10-3': 'Homework: component and integration tests for a second app with two components, <code>CourseReview</code> and <code>RatingSelector</code>. Test each component on its own, then both together, including the events they emit.',
  '10-4': 'Demo: install Playwright and the VS Code extension, host a very simple web app, record user actions on it with VS Code, then run the test and read the results.',
  '10-5': 'Host the Vue app from the component/integration exercise and replace <code>Ex2.vue</code> with the new version, which shows a form for a name and a score. Record an end-to-end test of this workflow: enter a student\'s name and score, click Submit, and check that the name and the correct letter grade are displayed.',
  '5-18': 'Set up the Blog Service server as in the "Running example: A Blog Service" slides. Complete the TODO in <code>q18.vue</code> so that it uses the POST API (<code>http://localhost:8000/posts</code>) of the Blog Service to add a new blog post.',
  '1-5': 'The JSON Placeholder API (<code>https://jsonplaceholder.typicode.com/</code>) needs no API key. Complete the GET and POST requests in <code>q5.html</code>. Example GET: <code>/posts/1</code>. Example POST: <code>/posts</code>.',
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const codeify = (s) => s.replace(/\b((?:q\d+[\w-]*|[A-Z]\w+)\.(?:html|css|vue|js)|stores\/[\w.]+|src\/[\w./]+)\b/g, '<code>$1</code>');
export function ctxHtml(wk, q) {
  const o = (SQ[wk] || {})[q]; if (!o) return '';
  const key = wk + '-' + q;
  const body = OVERRIDE[key] || o.text.split('\n\n').map((p) => codeify(esc(p.replace(/\s+/g, ' ').trim()))).filter(Boolean).map((p) => '<p>' + p + '</p>').join('');
  if (!body) return '';
  const ex = o.kind === 'EXERCISE';
  const src = 'Week ' + wk + ' Slides, page ' + o.page;
  const inner = OVERRIDE[key] ? '<p>' + body + '</p>' : body;
  return `<div class="callout gap"><p><strong>${ex ? 'Question' : 'From the slides'}</strong> · <em>${src}</em></p>${inner}</div>`;
}
