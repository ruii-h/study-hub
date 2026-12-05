/**
 * Names (navigation items, group headers, tab and page titles) are always capitalised properly: "2026 Lab Test",
 * "Past Lab Papers". Only plain lower-case words are touched, so code and brands (v-model, localStorage, EC2) stay as written.
 */
const MINOR = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'vs', 'with']);

export function titleCase(s: string): string {
  let start = true;
  return s.split(/(\s+)/).map((w) => {
    if (!w.trim()) return w;
    const m = /^([("'“‘]*)([a-z]+(?:-[a-z]+)*)([)"'”’:;,.?!]*(?:s)?)$/.exec(w);
    const first = start;
    start = /[·:(—-]$/.test(w) || (!/[A-Za-z0-9]/.test(w) && start);
    if (/^[A-Z][a-z]+(-[a-z]+)+$/.test(w)) return w.replace(/-[a-z]/g, (c) => c.toUpperCase()); // Self-check -> Self-Check
    if (!m || w.startsWith('v-') || (!first && MINOR.has(m[2]))) return w;
    return m[1] + m[2][0].toUpperCase() + m[2].slice(1) + m[3];
  }).join('');
}
