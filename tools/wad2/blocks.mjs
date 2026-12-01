// Splits an HTML fragment into its top-level blocks (depth aware), so topics can be reordered / merged by block index.
const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link']);
export function splitBlocks(html) {
  const out = []; let depth = 0, start = 0;
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(\/?)>/g; let m;
  const flush = (end) => { const s = html.slice(start, end).trim(); if (s) out.push(s); start = end; };
  while ((m = re.exec(html))) {
    const [all, close, tag, self] = m;
    if (VOID.has(tag.toLowerCase()) || self) continue;
    if (!close) { if (depth === 0) flush(m.index); depth++; }
    else { depth--; if (depth === 0) flush(m.index + all.length); }
  }
  flush(html.length);
  return out;
}
export const brief = (b) => b.replace(/<pre[\s\S]*?<\/pre>/g, '[code]').replace(/<table[\s\S]*?<\/table>/g, '[table]').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 150);
