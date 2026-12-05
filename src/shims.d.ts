declare module '*.html?raw' { const s: string; export default s; }
declare module '*.css?inline' { const s: string; export default s; }
declare module '*/engine.js' { const mount: (D: unknown, api: unknown) => () => void; export default mount; }
declare module 'virtual:lesson-ids' { const ids: Record<string, Record<string, number[]>>; export default ids; }
declare module '*/lesson-ids.mjs' { const plugin: () => import('vite').Plugin; export default plugin; }
