// IS112 Data Management: theory runs on the shared guide; the SQL tabs are this course's own views.
import { ACTIVE, onSchema } from './active.js';
import { FOUNDATION_GROUPS, FOUNDATION_ICONS, FOUNDATION_THEORY } from './foundations.js';
import { mountTheory, Bridge, SchemaSwitch, VIEWS } from './views';

const TAG_COLOURS = ['blue', 'yellow', 'orange', 'red', 'purple', 'green', 'yellow'];

type Raw = { tag: string; title: string; subtitle: string; tryButtons?: { label: string; lessonIdx: number }[]; html: string };

const lessonsOf = () => [...(FOUNDATION_THEORY as Raw[]), ...(ACTIVE.data.THEORY as Raw[])].map((t, i) => {
  const n = i + 1;
  let k = 0;
  const html = t.html.replace(/<div class="t-section">(\s*)<div class="t-h2">([\s\S]*?)<\/div>/g, (_, sp, h) => { k++; return `<div class="t-section" id="s${n}-${k}">${sp}<div class="t-h2" role="heading" aria-level="2"><span class="t-num">${n}.${k}</span>${h}</div>`; });
  const tries = (t.tryButtons ?? []).map((b) => `<button type="button" class="btn ghost try" data-pg="${b.lessonIdx}" data-ch="${n}">${b.label.replace(/^▶\s*/, '')}</button>`).join('');
  return { n, title: t.title, tag: t.tag, icon: [...FOUNDATION_ICONS, ...(ACTIVE.data.THEORY_ICONS as string[])][i], goal: t.subtitle, subtitle: t.subtitle, html: html + (tries ? `<div class="trybar">${tries}</div>` : '') };
});

const build = () => ({
  D: {
    lessons: lessonsOf(),
    groups: [...FOUNDATION_GROUPS, ...(ACTIVE.data.THEORY_GROUPS as { t: string; ns: number[] }[]).map((g) => ({ ...g, ns: g.ns.map((n) => n + FOUNDATION_THEORY.length) }))].map((g, i) => ({ ...g, tag: TAG_COLOURS[i % TAG_COLOURS.length] })),
    cards: [], quiz: {}, hard: {}, exam: { mcq: [], wr: [] },
  },
  api: { views: VIEWS, Bridge, TopAction: SchemaSwitch, mountViz: mountTheory },
  key: ACTIVE.key,
});
let now = build();
onSchema(() => { now = build(); });

/** The course as the chosen schema has it, and how to hear about a change. */
export const current = () => now;
export { onSchema };
