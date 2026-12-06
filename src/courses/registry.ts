export type CourseId = 'dbm' | 'wad1' | 'cf' | 'algo' | 'bpas' | 'idp' | 'ctp' | 'wad2';

export interface CourseMeta {
  id: CourseId;
  code: string;
  short: string;
  /** very short name for the phone top bar */
  nick: string;
  title: string;
  blurb: string;
  /** localStorage prefix used by that course's engine (kept identical to the original guides so existing progress survives) */
  storageKey: string;
  /** For a course that records chapters read per version of its content: versions in one list share chapters, lists add up. */
  readSets?: string[][];
  /** per-course accent colour: [dark theme, light theme] */
  accent: [string, string];
  tabs: string[];
  /** what the course calls its units in the UI; defaults to "Chapter" */
  unit?: string;
  /** Practice also offers the easier single-answer set */
  warmup?: boolean;
}

export const COURSES: CourseMeta[] = [
  {
    id: 'dbm', code: 'IS112', short: 'IS112', nick: 'DM', title: 'Data Management',
    blurb: 'SQL queries, database design and a live SQL playground.',
    storageKey: 'dbm_', readSets: [['_theory'], ['_adsphere', '_uni']], accent: ['#a5b4fc', '#4f46e5'],
    tabs: ['Theory', 'Browse Data', 'Schema', 'Practice Questions', 'Best Practices', 'Playground'],
  },
  {
    id: 'wad1', code: 'IS113', short: 'IS113', nick: 'WAD1', title: 'Web Application Development 1',
    blurb: 'HTML, JavaScript, Node, Express, EJS and MongoDB.',
    storageKey: 'wad1_', accent: ['#ff7b9c', '#bf3f66'],
    tabs: ['Theory', 'Practice', 'Code Archive'],
  },
  {
    id: 'cf', code: 'IS114', short: 'IS114', nick: 'CF', title: 'Computing Fundamentals',
    blurb: 'Hardware, operating systems, Linux, networks and security.',
    storageKey: 'cf1_', accent: ['#f0883e', '#bc4c00'],
    tabs: ['Theory', 'Practice', 'Definitions'],
  },
  {
    id: 'algo', code: 'IS115', short: 'IS115', nick: 'ALGO', title: 'Algorithms & Programming',
    blurb: 'Big-O, sorting, recursion, trees, graphs and live demos.',
    storageKey: 'algo1_', accent: ['#58a6ff', '#0969da'],
    tabs: ['Theory', 'Practice', 'Definitions'],
  },
  {
    id: 'ctp', code: 'IS1704', short: 'IS1704', nick: 'CTP', title: 'Computational Thinking & Programming',
    blurb: 'Python basics, data structures, files and efficiency.',
    storageKey: 'ctp1_', accent: ['#e3b341', '#9a6700'],
    tabs: ['Theory', 'Practice', 'ICE', 'Past Year Papers'],
  },
  {
    id: 'bpas', code: 'IS210', short: 'IS210', nick: 'BPAS', title: 'Business Process Analysis & Solutioning',
    blurb: 'BPMN, process analysis, requirements and innovation.',
    storageKey: 'bpas4_', unit: 'Module', accent: ['#3fb950', '#1a7f37'],
    tabs: ['Theory', 'Practice', 'Definitions'],
  },
  {
    id: 'idp', code: 'IS211', short: 'IS211', nick: 'IDP', title: 'Interaction Design & Prototyping',
    blurb: 'Design thinking, prototyping, evaluation and experiments.',
    storageKey: 'idp6_', warmup: true, accent: ['#bc8cff', '#8250df'],
    tabs: ['Theory', 'Practice', 'Flashcards', 'Definitions', 'Past Exam'],
  },
  {
    id: 'wad2', code: 'IS216', short: 'IS216', nick: 'WAD2', title: 'Web Application Development 2',
    blurb: 'JavaScript, APIs, Bootstrap, Vue, Axios and testing.',
    storageKey: 'wad2_', accent: ['#2ec4b6', '#0f766e'],
    tabs: ['Theory', 'Exam Practice', 'Code Archive'],
  },
];

export const byId = (id?: string) => COURSES.find((c) => c.id === id);

/** Lazy loaders: every course's data and stylesheet is its own chunk, fetched only when the course is opened. */
type Content = { D: unknown; api?: Record<string, unknown>; key?: string };
/** `live` is for a course whose content can change while it is open: read it again whenever `subscribe` fires. */
type Loaded = Content & { css: string; live?: () => Content; subscribe?: (f: () => void) => () => void };
export const loaders: Record<CourseId, () => Promise<Loaded>> = {
  dbm: async () => {
    const [mod, css] = await Promise.all([import('./dbm'), import('./dbm/style.css?inline')]);
    return { ...mod.current(), css: css.default, live: mod.current, subscribe: mod.onSchema };
  },
  wad1: async () => {
    const [D, css, run, map] = await Promise.all([import('./wad1/data.json'), import('./wad1/style.css?inline'), import('./wad2/run'), import('./wad1/skeleton')]);
    let stop = () => {};
    const disposeViz = () => { stop(); stop = () => {}; };
    return { D: D.default, css: css.default, api: { views: map.VIEWS, mountViz: (root: HTMLElement, chapter: string) => { disposeViz(); stop = run.mountRun(root, chapter); }, disposeViz } }; // Run & edit under the plain HTML pages of Weeks 1 to 3
  },
  cf: async () => { const [D, css] = await Promise.all([import('./cf/data.json'), import('./cf/style.css?inline')]); return { D: D.default, css: css.default }; },
  algo: async () => {
    const [D, css] = await Promise.all([import('./algo/data.json'), import('./algo/style.css?inline')]);
    const demos = await import('./algo/demos'); // React demo components (binary search, sorting, BFS/DFS, UCS)
    return { D: D.default, css: css.default, api: { mountDemos: demos.mountDemos, disposeDemos: demos.disposeDemos } };
  },
  bpas: async () => {
    const [D, css] = await Promise.all([import('./bpas/data.json'), import('./bpas/style.css?inline')]);
    const katex = (await import('katex/dist/katex.min.css?inline')).default; // BPAS formulas are pre-rendered; only the KaTeX CSS/fonts are needed
    return { D: D.default, css: katex + ' ' + css.default };
  },
  idp: async () => { const [D, css] = await Promise.all([import('./idp/data.json'), import('./idp/style.css?inline')]); return { D: D.default, css: css.default }; },
  wad2: async () => {
    const [D, css, viz] = await Promise.all([import('./wad2/data.json'), import('./wad2/style.css?inline'), import('./wad2/viz')]);
    return { D: D.default, css: css.default, api: { mountViz: viz.mountViz, disposeViz: viz.disposeViz } }; // viz = live "see what the code looks like" cards under code blocks
  },
  ctp: async () => { const [D, css] = await Promise.all([import('./ctp/data.json'), import('./ctp/style.css?inline')]); return { D: D.default, css: css.default }; },
};
