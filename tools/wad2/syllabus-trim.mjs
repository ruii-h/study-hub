// Trims backend detail that the slides and lab tests never ask for (Express/Mongo/Atlas) from the syllabus topics. Re-runnable.
import fs from 'fs';
import { splitBlocks } from './blocks.mjs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const get = (id) => D.THEORY.find((t) => t.id === id);
// n76: drop the production-style CORS pattern (MongoDB server only)
{ const t = get('n76'), B = splitBlocks(t.html); const i = B.findIndex((b) => b.includes('The MongoDB version shows a more locked-down')); if (i >= 0) { B.splice(i, 2); t.html = B.join('\n'); } }
// n100: drop the Atlas/Compass row
{ const t = get('n100'); t.html = t.html.replace(/<tr>\s*<td><strong>MongoDB Atlas \+ Compass<\/strong><\/td>[\s\S]*?<\/tr>\n?/, ''); }
// n3: say what the slides cover
{ const t = get('n3');
  t.html = t.html.replace('Node.js + Express.js + (file storage OR MongoDB via Mongoose) — the backend that stores and serves data', 'a backend server (Node.js + Express.js, provided for you) that stores and serves data');
  t.html = t.html.replace(/by Week 5 you have a Vue frontend \(styled with Bootstrap\) making Axios calls to an Express backend that persists blog posts either to a JSON file or to a MongoDB Atlas cluster\./, 'by Week 5 you have a Vue frontend (styled with Bootstrap) making Axios calls to a blog server that is provided for you. The slides say Node and Express are covered in WAD1, so you only need to run that server and know its endpoints.'); }
// glossary: the Express row points to the optional note
{ const t = get('n3g'); t.html = t.html.replace(/<strong>Server, Express, MongoDB<\/strong><\/td><td>[^<]*<\/td><td><a class="xl" onclick="go\('th','n90'\)">Express app structure<\/a>/, `<strong>Server, Express, MongoDB</strong></td><td>The server runs your backend code. The course gives you the server, so you only run it and call it with Axios. Express and MongoDB are background, not examined.</td><td><a class="xl" onclick="go('th','n89')">What the slides expect about the backend</a>`); }
fs.writeFileSync(F, JSON.stringify(D));
