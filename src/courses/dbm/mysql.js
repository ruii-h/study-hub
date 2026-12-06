// MySQL text handling for the in-browser engine (SQLite): comments, splitting a script into statements, and the small syntax differences.
// Stored procedures, functions and triggers are not translated here: routines.js runs them.

/** Comments replaced by spaces (every position stays where it was); strings and `names` are left alone. */
export const blankComments = (sql) => sql.replace(
  /('(?:\\[\s\S]|''|[^'\\])*'|"(?:\\[\s\S]|""|[^"\\])*"|`[^`]*`)|--[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\//g,
  (m, keep) => keep || m.replace(/[^\n]/g, ' '),
);

const ENDS_COMPOUND = new Set(['IF', 'WHILE', 'LOOP', 'REPEAT', 'FOR']);
const ROUTINE = new Set(['PROCEDURE', 'FUNCTION', 'TRIGGER', 'EVENT']);

/**
 * A script into statements. Follows the DELIMITER command, and also keeps a CREATE PROCEDURE / FUNCTION / TRIGGER together
 * (BEGIN ... END) when the script forgot to change the delimiter.
 * Each item: { text, start, end } where start..end is where the statement (and its delimiter) sits in the script.
 */
export function splitStatements(sql) {
  const src = blankComments(sql), out = [];
  let delim = ';', from = 0, i = 0, depth = 0, routine = false, words = 0, first = '';
  const flush = (at, next) => {
    const chunk = src.slice(from, at), text = chunk.trim();
    if (text) { const start = from + chunk.length - chunk.trimStart().length; out.push({ text, start, end: next }); }
    from = next; depth = 0; routine = false; words = 0; first = '';
  };
  while (i < src.length) {
    const c = src[i];
    if (/\S/.test(c) && /^\s*$/.test(src.slice(from, i))) {
      const d = /DELIMITER[ \t]+(\S+)[ \t]*(?:\r?\n|$)/iy; d.lastIndex = i;
      const m = d.exec(src);
      if (m) { delim = m[1]; i = from = d.lastIndex; continue; }
    }
    if (c === "'" || c === '"' || c === '`') {
      i++;
      while (i < src.length && src[i] !== c) i += src[i] === '\\' ? 2 : 1;
      i++; continue;
    }
    if (/[A-Za-z_]/.test(c) && !/\w/.test(src[i - 1] ?? ' ')) {
      let j = i; while (j < src.length && /\w/.test(src[j])) j++;
      const w = src.slice(i, j).toUpperCase();
      if (!first) first = w;
      if (++words < 9 && first === 'CREATE' && ROUTINE.has(w)) routine = true;
      if (routine) {
        if (w === 'BEGIN' || w === 'CASE') depth++;
        else if (w === 'END') {
          const nx = /^\s*([A-Za-z]+)/.exec(src.slice(j))?.[1]?.toUpperCase();
          if (nx && ENDS_COMPOUND.has(nx)) { j = src.indexOf(nx, j) + nx.length; }
          else { depth--; if (nx === 'CASE') j = src.indexOf('CASE', j) + 4; }
        }
      }
      i = j; continue;
    }
    if (src.startsWith(delim, i) && (delim !== ';' || !routine || depth <= 0)) { flush(i, i + delim.length); i += delim.length; continue; }
    i++;
  }
  flush(src.length, src.length);
  return out;
}

/** The statement the cursor is in (or the nearest one before it). */
export function statementAtCursor(sql, pos) {
  const all = splitStatements(sql);
  return (all.find((s) => pos >= s.start && pos <= s.end) ?? all.filter((s) => s.end <= pos).at(-1) ?? all.at(-1))?.text ?? '';
}

/** MySQL syntax that SQLite spells differently, applied to one statement. */
export function convertStmt(s) {
  if (!s || /^\s*--/.test(s)) return s;
  s = s.replace(/^\s*START\s+TRANSACTION\b/i, 'BEGIN');
  s = s.replace(/^\s*TRUNCATE\s+(?:TABLE\s+)?(\w+)\s*$/i, 'DELETE FROM $1');
  // AUTO_INCREMENT: SQLite wants the column spelled INTEGER PRIMARY KEY AUTOINCREMENT, inline
  if (/^\s*CREATE\s+(?:TEMPORARY\s+)?TABLE\b/i.test(s) && /\bAUTO_INCREMENT\b/i.test(s)) {
    s = s.replace(/\)\s*AUTO_INCREMENT\s*=\s*\d+/gi, ')');
    const col = /(\w+|`[^`]+`)\s+(?:BIG|SMALL|TINY|MEDIUM)?INT(?:EGER)?(?:\(\d+\))?(?:\s+UNSIGNED)?(?:\s+NOT\s+NULL|\s+PRIMARY\s+KEY){0,2}\s+AUTO_INCREMENT/i.exec(s);
    if (col) {
      const bare = col[1].replace(/`/g, '');
      // a separate PRIMARY KEY (col) must go: the column carries it now
      s = s.replace(new RegExp('\\s*,\\s*(?:CONSTRAINT\\s+\\w+\\s+)?PRIMARY\\s+KEY\\s*\\(\\s*`?' + bare + '`?\\s*\\)', 'i'), '');
      s = s.replace(/(\w+|`[^`]+`)\s+(?:BIG|SMALL|TINY|MEDIUM)?INT(?:EGER)?(?:\(\d+\))?(?:\s+UNSIGNED)?(?:\s+NOT\s+NULL|\s+PRIMARY\s+KEY){0,2}\s+AUTO_INCREMENT(?:\s+PRIMARY\s+KEY|\s+NOT\s+NULL)*/i, '$1 INTEGER PRIMARY KEY AUTOINCREMENT');
    }
  }
  // SQLite has no IF NOT EXISTS on ADD COLUMN
  s = s.replace(/\bADD\s+COLUMN\s+IF\s+NOT\s+EXISTS\b/gi, 'ADD COLUMN');
  // IF(cond, a, b) is IIF in SQLite; leave IF NOT EXISTS, IF EXISTS and the IF ... THEN statements alone
  s = s.replace(/\bIF\s*(?!\s*NOT\s+EXISTS|\s+EXISTS|\s*NULL|\s*THEN|\s*ELSE)(?=\()/gi, 'IIF');
  s = s.replace(/\bYEAR\s*\(\s*CURDATE\s*\(\s*\)\s*\)/gi, "CAST(strftime('%Y','now') AS INTEGER)");
  s = s.replace(/\bYEAR\s*\(\s*([^)]+?)\s*\)/gi, (_, e) => `CAST(strftime('%Y',${e}) AS INTEGER)`);
  s = s.replace(/\bMONTH\s*\(\s*CURDATE\s*\(\s*\)\s*\)/gi, "CAST(strftime('%m','now') AS INTEGER)");
  s = s.replace(/\bMONTH\s*\(\s*([^)]+?)\s*\)/gi, (_, e) => `CAST(strftime('%m',${e}) AS INTEGER)`);
  s = s.replace(/\bEXTRACT\s*\(\s*YEAR\s+FROM\s+([^)]+?)\s*\)/gi, (_, e) => `CAST(strftime('%Y',${e.trim()}) AS INTEGER)`);
  s = s.replace(/\bEXTRACT\s*\(\s*MONTH\s+FROM\s+([^)]+?)\s*\)/gi, (_, e) => `CAST(strftime('%m',${e.trim()}) AS INTEGER)`);
  s = s.replace(/\bCURDATE\s*\(\s*\)/gi, "date('now')");
  s = s.replace(/\bNOW\s*\(\s*\)/gi, "datetime('now')");
  s = s.replace(/\bOFFSET\s+(\d+)\s*-\s*(\d+)\b/gi, (_, a, b) => `OFFSET ${+a - +b}`);
  return s;
}
