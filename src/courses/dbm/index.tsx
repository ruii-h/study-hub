// IS112 Data Management: theory runs on the shared guide; the SQL tabs are this course's own views.
import { ACTIVE, onSchema } from './active.js';
import { mountTheory, Bridge, SchemaSwitch, VIEWS } from './views';

const TAG_COLOURS = ['blue', 'yellow', 'orange', 'red', 'purple', 'green', 'yellow'];

type Raw = { tag: string; title: string; subtitle: string; tryButtons?: { label: string; lessonIdx: number }[]; html: string };

type Group = { t: string; ns: number[] };

/** Chapters numbered in the order the side list shows them, whatever order the source keeps them in. */
function course() {
  const raw = ACTIVE.data.THEORY as Raw[];
  const icons = ACTIVE.data.THEORY_ICONS as string[];
  const source = ACTIVE.data.THEORY_GROUPS as Group[];
  const order = source.flatMap((g) => g.ns);
  const lessons = order.map((from, i) => {
    const t = raw[from - 1];
    const n = i + 1;
    let k = 0;
    const html = t.html.replace(/<div class="t-section">(\s*)<div class="t-h2">([\s\S]*?)<\/div>/g, (_, sp, h) => { k++; return `<div class="t-section" id="s${n}-${k}">${sp}<div class="t-h2" role="heading" aria-level="2"><span class="t-num">${n}.${k}</span>${h}</div>`; });
    const tries = (t.tryButtons ?? []).map((b) => `<button type="button" class="btn ghost try" data-pg="${b.lessonIdx}" data-ch="${n}">${b.label.replace(/^▶\s*/, '')}</button>`).join('');
    return { n, title: t.title, tag: t.tag, icon: icons[from - 1], goal: t.subtitle, subtitle: t.subtitle, html: html + (tries ? `<div class="trybar">${tries}</div>` : '') };
  });
  const groups = source.map((g, i) => ({ t: g.t, ns: g.ns.map((n) => order.indexOf(n) + 1), tag: TAG_COLOURS[i % TAG_COLOURS.length] }));
  return { lessons, groups };
}

const build = () => ({
  D: {
    ...course(),
    cards: [], quiz: {}, hard: {}, exam: { mcq: [], wr: [] },
    ...('TUTS' in ACTIVE.data ? { tuts: ACTIVE.data.TUTS, tutName: 'Exercises' } : {}),
  },
  api: { views: VIEWS, Bridge, TopAction: SchemaSwitch, mountViz: mountTheory, progress: '_' + ACTIVE.key },
  key: ACTIVE.key,
});
let now = build();
onSchema(() => { now = build(); });

/** The course as the chosen schema has it, and how to hear about a change. */
export const current = () => now;
export { onSchema };
