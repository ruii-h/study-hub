// Vite plugin: `virtual:lesson-ids` lists the chapter numbers each course really has, read from the course content at build time,
// so the landing page's totals can never drift from what is inside. Shape: { courseId: { visitedSetSuffix: number[] } }.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ID = 'virtual:lesson-ids';

export default function lessonIds() {
  const courses = path.resolve('src/courses');
  return {
    name: 'lesson-ids',
    resolveId: (id) => (id === ID ? '\0' + ID : null),
    async load(id) {
      if (id !== '\0' + ID) return null;
      const out = {};
      for (const c of fs.readdirSync(courses, { withFileTypes: true })) {
        const file = path.join(courses, c.name, 'data.json');
        if (!c.isDirectory() || !fs.existsSync(file)) continue;
        this.addWatchFile(file);
        out[c.name] = { '': JSON.parse(fs.readFileSync(file, 'utf8')).lessons.map((l) => l.n) };
      }
      // IS112 builds its chapters in code, one set per choice on its switch
      const { SCHEMAS } = await import(pathToFileURL(path.join(courses, 'dbm/active.js')).href);
      out.dbm = Object.fromEntries(SCHEMAS.map((s) => ['_' + s.key, s.data.THEORY.map((_, i) => i + 1)]));
      for (const f of ['active.js', 'content.js', 'uni.js', 'foundations.js']) this.addWatchFile(path.join(courses, 'dbm', f));
      return 'export default ' + JSON.stringify(out);
    },
  };
}
