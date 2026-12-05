// Small shorthand for Mermaid ER diagrams, used by the Non-SQL theory and exercises.
//   er(['STOCK: *StockID, StockName', 'PRICE(w): ~EffectiveDate, Price'], ['STOCK 1 = + PRICE has'])
// Entity: NAME (underscores show as spaces), (w) weak or (a) associative, then attributes:
//   *identifier   ~partial identifier   {multivalued}   [derived]   anything else is a plain attribute.
// Relationship: A, how many A, line (- plain, = identifying), how many B, B, label.
//   How many: 1 exactly one, ? zero or one, + one or more, * zero or more.
const LEFT = { 1: '||', '?': '|o', '+': '}|', '*': '}o' };
const RIGHT = { 1: '||', '?': 'o|', '+': '|{', '*': 'o{' };
const word = (s) => s.trim().replace(/[^A-Za-z0-9_\-()]+/g, '_').replace(/_+$/, '');

function attr(a) {
  let s = a.trim(), kind = '_';
  if (s[0] === '*') { kind = 'ID'; s = s.slice(1); } else if (s[0] === '~') { kind = 'partial'; s = s.slice(1); } else if (s[0] === '{') { kind = 'multi'; s = s.slice(1, -1); } else if (s[0] === '[') { kind = 'derived'; s = s.slice(1, -1); }
  return `    ${kind} ${word(s)}`;
}

export function er(entities, relations) {
  const lines = ['erDiagram'], weak = [], assoc = [];
  for (const e of entities) {
    const [, id, kind, list = ''] = /^(\w+)(?:\((w|a)\))?(?::(.*))?$/.exec(e);
    const label = id.replace(/_/g, ' ') + (kind === 'w' ? ' (weak)' : kind === 'a' ? ' (associative)' : '');
    const attrs = list.split(',').filter((x) => x.trim()).map(attr);
    lines.push(`  e_${id}["${label}"]` + (attrs.length ? ` {\n${attrs.join('\n')}\n  }` : ''));
    if (kind === 'w') weak.push('e_' + id);
    if (kind === 'a') assoc.push('e_' + id);
  }
  for (const r of relations) {
    const [, a, ma, line, mb, b, label = 'has'] = /^(\w+) ([1?+*]) ([-=]) ([1?+*]) (\w+)(?: (.*))?$/.exec(r);
    lines.push(`  e_${a} ${LEFT[ma]}--${RIGHT[mb]} e_${b} : "${label}${line === '=' ? ' (identifying)' : ''}"`);
  }
  if (weak.length) lines.push('  classDef weak stroke-width:4px', `  class ${weak.join(',')} weak`);
  if (assoc.length) lines.push('  classDef assoc stroke-dasharray:7 4', `  class ${assoc.join(',')} assoc`);
  return `<pre class="mermaid er">${lines.join('\n')}</pre>`;
}

/** What the marks on the diagrams mean (shown once above them). */
export const ER_KEY = '<div class="t-callout info"><b>Reading the diagrams.</b> The line ends are crow’s feet: <b>‖</b> exactly one, <b>o|</b> zero or one, <b>|&lt;</b> one or more, <b>o&lt;</b> zero or more. Thick border: weak entity. Dashed border: associative entity. Beside an attribute: <b>ID</b> identifier, <b>partial</b> partial identifier, <b>multi</b> multivalued, <b>derived</b> derived.</div>';
