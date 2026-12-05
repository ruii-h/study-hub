export type CourseId = 'dbm' | 'wad1' | 'cf' | 'algo' | 'bpas' | 'idp' | 'ctp' | 'wad2';

export interface CourseMeta {
  id: CourseId;
  code: string;
  short: string;
  title: string;
  blurb: string;
  chapters: number;
  cards: number;
  /** localStorage prefix used by that course's engine (kept identical to the original guides so existing progress survives) */
  storageKey: string;
  /** For a course that records chapters read per version of its content: versions in one list share chapters, lists add up. */
  readSets?: string[][];
  /** per-course accent colour: [dark theme, light theme] */
  accent: [string, string];
  tabs: string[];
  /** what the course calls its units in the UI; defaults to "Chapter" */
  unit?: string;
}

export const COURSES: CourseMeta[] = [
  {
    id: 'dbm', code: 'IS112', short: 'IS112', title: 'Data Management',
    blurb: 'Relational databases and MySQL: queries, joins, subqueries, DDL, stored procedures and triggers, with a SQL playground over two databases you can swap between (AdSphere and University), plus non-SQL design and storage theory.',
    chapters: 38, cards: 0, storageKey: 'dbm_', readSets: [['_theory'], ['_adsphere', '_uni']], accent: ['#a5b4fc', '#4f46e5'],
    tabs: ['Theory', 'Browse Data', 'Schema', 'Practice Questions', 'Best Practices', 'Playground'],
  },
  {
    id: 'wad1', code: 'IS113', short: 'IS113', title: 'Web Application Development 1',
    blurb: 'HTML and forms, JavaScript, Node and Express, EJS, files and MVC, MongoDB with Mongoose, sessions and authentication, with the weekly examples and exercise code.',
    chapters: 12, cards: 96, storageKey: 'wad1_', accent: ['#ff7b9c', '#bf3f66'],
    tabs: ['Theory', 'Practice', 'Flashcards', 'Code Archive'],
  },
  {
    id: 'cf', code: 'IS114', short: 'IS114', title: 'Computing Fundamentals',
    blurb: 'Hardware, operating systems, Linux pipelines, file systems, networks, the Web, LANs and NAT, cloud computing and information security.',
    chapters: 10, cards: 140, storageKey: 'cf1_', accent: ['#f0883e', '#bc4c00'],
    tabs: ['Theory', 'Practice', 'Flashcards', 'Cheat-sheet'],
  },
  {
    id: 'algo', code: 'IS115', short: 'IS115', title: 'Algorithms & Programming',
    blurb: 'Counting, Big-O, sorting, recursion, trees, heaps, graphs and the limits of computation, with four live demos.',
    chapters: 12, cards: 122, storageKey: 'algo1_', accent: ['#58a6ff', '#0969da'],
    tabs: ['Theory', 'Practice', 'Flashcards', 'Cheat-sheet'],
  },
  {
    id: 'bpas', code: 'IS210', short: 'IS210', title: 'Business Process Analysis & Solutioning',
    blurb: 'Business-IT alignment, BPMN, static and dynamic analysis, requirements, blueprints and process innovation.',
    chapters: 13, cards: 92, storageKey: 'bpas4_', unit: 'Module', accent: ['#3fb950', '#1a7f37'],
    tabs: ['Theory', 'Practice', 'Flashcards', 'Cheat-sheet'],
  },
  {
    id: 'idp', code: 'IS211', short: 'IS211', title: 'Interaction Design & Prototyping',
    blurb: 'Design thinking, prototyping, interaction models, evaluation, experiments and human-AI interaction.',
    chapters: 23, cards: 111, storageKey: 'idp6_', accent: ['#bc8cff', '#8250df'],
    tabs: ['Theory', 'Practice', 'Flashcards', 'Cheat-sheet', 'Past Exam'],
  },
  {
    id: 'ctp', code: 'IS1704', short: 'IS1704', title: 'Computational Thinking & Programming',
    blurb: 'Python from variables to dictionaries: functions, loops, lists, tuples, files, scope and computational efficiency, with past exam papers.',
    chapters: 12, cards: 120, storageKey: 'ctp1_', accent: ['#e3b341', '#9a6700'],
    tabs: ['Theory', 'Practice', 'Flashcards', 'ICE', 'Past Year Papers'],
  },
  {
    id: 'wad2', code: 'IS216', short: 'IS216', title: 'Web Application Development 2',
    blurb: 'HTML, JavaScript and APIs, CSS and Bootstrap, Vue, Axios and testing, with scenario cheat sheets, and the full course Code Archive with every page runnable and editable.',
    chapters: 30, cards: 0, storageKey: 'wad2_', accent: ['#2ec4b6', '#0f766e'],
    tabs: ['Theory', 'Exam Practice', 'Cheat sheets', 'Code Archive'],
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
    const [D, css, run] = await Promise.all([import('./wad1/data.json'), import('./wad1/style.css?inline'), import('./wad2/run')]);
    let stop = () => {};
    const disposeViz = () => { stop(); stop = () => {}; };
    return { D: D.default, css: css.default, api: { mountViz: (root: HTMLElement, chapter: string) => { disposeViz(); stop = run.mountRun(root, chapter); }, disposeViz } }; // Run & edit under the plain HTML pages of Weeks 1 to 3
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
