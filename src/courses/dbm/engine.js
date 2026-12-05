// The MySQL-style SQL runner: loads the chosen schema's data into an in-browser database and executes one statement at a time.
import { ACTIVE } from './active.js';
import { mysqlToSqlite } from './mysql.js';

const pad = (n) => String(n).padStart(2, '0');
const parts = (v) => { const m = /^(\d{4})-(\d\d)-(\d\d)(?:[ T](\d\d):(\d\d):(\d\d))?/.exec(v ?? ''); return m ? m.slice(1).map((x) => +(x || 0)) : null; };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const utc = (v) => { const p = parts(v); return p ? Date.UTC(p[0], p[1] - 1, p[2]) : null; };

/** MySQL functions the engine does not have built in. sql.js fixes each function's arity from fn.length. */
function addFunctions(db) {
  const fn = (name, f) => db.create_function(name, f);
  fn('DAY', (v) => parts(v)?.[2] ?? null);
  fn('DAYOFMONTH', (v) => parts(v)?.[2] ?? null);
  fn('MONTHNAME', (v) => (parts(v) ? MONTHS[parts(v)[1] - 1] : null));
  fn('DATEDIFF', (a, b) => (utc(a) === null || utc(b) === null ? null : (utc(a) - utc(b)) / 864e5));
  fn('DATE_FORMAT', (v, f) => { const p = parts(v); if (!p) return null; const [y, m, d, h = 0, i = 0, s = 0] = p;
    const map = { Y: y, y: pad(y % 100), m: pad(m), c: m, d: pad(d), e: d, M: MONTHS[m - 1], b: MONTHS[m - 1].slice(0, 3), H: pad(h), i: pad(i), s: pad(s) };
    return String(f).replace(/%(.)/g, (_, k) => map[k] ?? k); });
  fn('LEFT', (s, n) => (s === null ? null : String(s).slice(0, n)));
  fn('RIGHT', (s, n) => (s === null ? null : n > 0 ? String(s).slice(-n) : ''));
  for (let n = 2; n <= 6; n++) {
    const args = 'abcdef'.slice(0, n).split('').join(',');
    // eslint-disable-next-line no-new-func
    fn('CONCAT', new Function(`return function (${args}) { const x = [${args}]; return x.some((v) => v === null) ? null : x.join(''); }`)());
  }
}

export function createDb(SQL, data = ACTIVE.data) {
  const db = new SQL.Database();
  addFunctions(db);
  db.run(data.INIT_SQL);
  return db;
}

// Comments blanked with spaces so that cursor positions still line up
const blank = (sql) => sql.split('\n').map((l) => { const i = l.indexOf('--'); return i >= 0 ? l.slice(0, i) + ' '.repeat(l.length - i) : l; }).join('\n');
export const parseStatements = (sql) => blank(sql).split(';').map((s) => s.trim()).filter(Boolean);
export function statementAtCursor(sql, pos) {
  let at = 0;
  for (const part of blank(sql).split(';')) {
    const end = at + part.length;
    if (pos >= at && pos <= end && part.trim()) return part.trim();
    at = end + 1;
  }
  return parseStatements(sql).at(-1) || '';
}

/** Whole script into statements, keeping procedure and trigger bodies and DELIMITER blocks together. */
export function splitScript(sql) {
  if (/\b(PROCEDURE|TRIGGER)\b|\bDELIMITER\b/i.test(blank(sql))) return [sql];
  return parseStatements(sql);
}

const colName = (c) => c
  .replace(/CAST\(strftime\('%Y'\s*,\s*(.+?)\)\s+AS\s+INTEGER\)/gi, 'EXTRACT(year FROM $1)')
  .replace(/CAST\(strftime\('%m'\s*,\s*(.+?)\)\s+AS\s+INTEGER\)/gi, 'EXTRACT(month FROM $1)')
  .replace(/CAST\(strftime\('%d'\s*,\s*(.+?)\)\s+AS\s+INTEGER\)/gi, 'EXTRACT(day FROM $1)');

/** MySQL's own commands for looking around a database. */
function inspect(s) {
  let m;
  if (/^SHOW\s+TABLES\s*$/i.test(s)) return "SELECT name AS Tables_in_adsphere FROM sqlite_master WHERE type='table' ORDER BY name";
  if ((m = /^(?:DESCRIBE|DESC|SHOW\s+COLUMNS\s+FROM)\s+`?(\w+)`?\s*$/i.exec(s))) {
    return `SELECT name AS Field, type AS Type, CASE "notnull" WHEN 1 THEN 'NO' ELSE 'YES' END AS "Null", CASE WHEN pk > 0 THEN 'PRI' ELSE '' END AS "Key", dflt_value AS "Default" FROM pragma_table_info('${ACTIVE.data.SCHEMA.find((t) => t.name.toLowerCase() === m[1].toLowerCase())?.name || m[1]}')`;
  }
  return null;
}

/** Runs one statement and returns its result sets. Throws with the engine's message on bad SQL. */
export function execute(db, raw) {
  const text = raw.trim().replace(/;\s*$/, '');
  if (/^(CREATE\s+(DATABASE|SCHEMA)|DROP\s+DATABASE|USE)\b/i.test(text)) return { sets: [], query: false };
  const stmt = inspect(text) ?? mysqlToSqlite(raw);
  const sets = db.exec(stmt).map((r) => ({ columns: r.columns.map(colName), values: r.values }));
  return { sets, query: /^(SELECT|WITH)\b/i.test(stmt.trim()) };
}
