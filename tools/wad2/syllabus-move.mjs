// Syllabus audit of chapter "Express & MongoDB": the slides only say the blog server is "covered in WAD1" (run it, know its endpoints),
// and no lab test asks for Express, Mongoose or EJS. The API contract and the REST verbs stay with Axios; the rest moves to an optional chapter. Re-runnable.
import fs from 'fs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const get = (id) => D.THEORY.find((t) => t.id === id);
for (const id of ['n91', 'n93']) get(id).group = 'Axios CRUD';
for (const id of ['n89', 'n90', 'n94', 'n95']) get(id).group = 'Beyond the syllabus';
const n89 = get('n89');
if (!n89.html.includes('data-sy="1"')) {
  n89.title = 'Read this first: what the slides expect about the backend';
  n89.html = `<div class="callout warning" data-sy="1"><p><strong>Not examined.</strong> The Week 5 slides say Express and Node.js "are covered in WAD1". They only ask you to <strong>run</strong> the provided blog server (<code>pnpm install</code>, then <code>pnpm dev</code>) and to know its endpoints, which are in <a class="xl" onclick="go('th','n93')">The Blog API Contract</a>. The Week 1 slides name the Node/Express/MongoDB stack in one bullet, and the Week 4 slides mention EJS once, as an example of server-side routing. No lab test asks you to write Express, Mongoose or EJS code, only to start the server the question provides.</p></div>
<p>Everything in this chapter is optional background for curiosity. You can skip it for the exam.</p>
` + n89.html.replace(/^<p>Two parallel/, '<p>Two parallel');
  n89.html = n89.html.replace(/\(see <a class="xl" onclick="go\('th','n93'\)">§10\.4<\/a>\)/, '(see <a class="xl" onclick="go(\'th\',\'n93\')">The Blog API Contract</a>)');
}
fs.writeFileSync(F, JSON.stringify(D));
