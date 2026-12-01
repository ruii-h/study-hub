// Cuts Express app structure, MongoDB/Mongoose and EJS (and their intro) from the theory: out of syllabus. Re-runnable.
import fs from 'fs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
D.THEORY = D.THEORY.filter((t) => !['n89', 'n90', 'n94', 'n95'].includes(t.id));
const get = (id) => D.THEORY.find((t) => t.id === id);
get('n14').html = get('n14').html.replace(/\(see the <code>dotenv<\/code>\/<code>config\.env<\/code> discussion in <a class="xl" onclick="go\('th','n94'\)">§10\.5<\/a>, which exists precisely to solve this problem\)/, 'for example in a <code>.env</code> file that is not committed');
get('n3g').html = get('n3g').html.replace(/<td>The server runs your backend code\.[^<]*<\/td><td><a class="xl" onclick="go\('th','n89'\)">[^<]*<\/a>/, `<td>The server runs your backend code. The course gives you the server, so you only run it and call it with Axios. <strong>Express and MongoDB are out of syllabus.</strong></td><td><a class="xl" onclick="go('th','n93')">The Blog API Contract</a>`);
const n93 = get('n93');
if (!n93.html.includes('data-oos="1"')) n93.html = `<div class="callout warning" data-oos="1"><p><strong>Out of syllabus.</strong> Writing the server (Node.js, Express, MongoDB, EJS) is <strong>not</strong> part of this course: the Week 5 slides say these are "covered in WAD1". You only <strong>run</strong> the provided server (<code>pnpm install</code>, then <code>pnpm dev</code>) and call its endpoints with Axios, as below. For that reason the notes do not teach Express, Mongoose or EJS.</p></div>\n` + n93.html;
fs.writeFileSync(F, JSON.stringify(D));
