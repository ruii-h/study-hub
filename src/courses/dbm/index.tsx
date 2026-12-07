// IS112 Data Management: theory runs on the shared guide; the SQL tabs are this course's own views.
import { ACTIVE, SCHEMAS, onSchema, chooseSchema } from './active.js';
import { mountTheory, Bridge, SchemaSwitch, VIEWS } from './views';

const TAG_COLOURS = ['blue', 'yellow', 'orange', 'red', 'purple', 'green', 'yellow'];

type Raw = { tag: string; title: string; subtitle: string; tryButtons?: { label: string; lessonIdx: number }[]; html: string };

type Group = { t: string; ns: number[] };

/** Chapters numbered in the order the side list shows them, whatever order the source keeps them in. */
function course(data: any = ACTIVE.data) {
  const raw = data.THEORY as Raw[];
  const icons = data.THEORY_ICONS as string[];
  const source = data.THEORY_GROUPS as Group[];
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

// ---- search across all three schemas ----
type Entry = { n: number; ch: string; id: string; title: string; text: string; schema: string; schemaName: string; foreign?: boolean };
const cache: Record<string, Entry[]> = {};
const SEC_RE = /<(div|section)\b([^>]*)\bclass="([^"]*\b(?:t-section|case-file)\b[^"]*)"([^>]*)>/g;
/** Every section of a schema's theory as a search entry (same section ids the guide gives them when that schema is open). */
function entriesOf(sc: (typeof SCHEMAS)[number]): Entry[] {
  if (cache[sc.key]) return cache[sc.key];
  const out: Entry[] = []; const t = document.createElement('div');
  course(sc.data).lessons.forEach((l) => {
    let k = 0;
    const html = l.html.replace(SEC_RE, (m, tg, a, c, b) => (/\s(?:id|data-sid)=/.test(a + b) ? m : '<' + tg + a + 'class="' + c + '" data-sid="x' + l.n + '-' + (++k) + '"' + b + '>'));
    t.innerHTML = html.replace(/<\/(div|p|li|td|th|h\d|span|b|strong)>/g, '$& ');
    t.querySelectorAll<HTMLElement>('.t-section,.case-file').forEach((e) => {
      if (e.classList.contains('t-section') && /Real-life case files/.test(e.querySelector('.t-h2')?.textContent || '')) return;
      const h = e.querySelector('.t-h2,h3,.gt'); const nm = e.querySelector('.t-num');
      let title = (h?.textContent || '').replace(/\s+/g, ' ').trim(); if (nm) title = title.replace(nm.textContent || '', '').trim();
      out.push({ n: l.n, ch: l.title, id: e.id || e.dataset.sid || '', title: (nm ? nm.textContent + ' ' : '') + (title || 'Overview'), text: (e.textContent || '').replace(/\s+/g, ' ').trim(), schema: sc.key, schemaName: sc.name });
    });
  });
  return (cache[sc.key] = out);
}
type Start = { schema?: string; n: number; sec?: string; q?: string; y?: number; tab?: string; back?: unknown } | null;
let pending: Start = null;
/** Opens a place in another schema: the course rebuilds on that schema and starts there. */
function jump(start: NonNullable<Start>) { pending = start; chooseSchema(start.schema!); }

const build = () => {
  const start = pending; pending = null;
  return {
    D: {
      ...course(),
      cards: [], quiz: {}, hard: {}, exam: { mcq: [], wr: [] },
      ...('TUTS' in ACTIVE.data ? { tuts: ACTIVE.data.TUTS, tutName: 'Exercises' } : {}),
    },
    api: {
      views: VIEWS, Bridge, TopAction: SchemaSwitch, mountViz: mountTheory, progress: '_' + ACTIVE.key,
      schema: ACTIVE.key, schemaName: ACTIVE.name, start,
      /** the other schemas' sections, for the search box */
      otherEntries: () => SCHEMAS.filter((x) => x.key !== ACTIVE.key).flatMap((x) => entriesOf(x).map((e) => ({ ...e, foreign: true }))),
      jump,
    },
    key: ACTIVE.key,
  };
};
let now = build();
onSchema(() => { now = build(); });

/** The course as the chosen schema has it, and how to hear about a change. */
export const current = () => now;
export { onSchema };
