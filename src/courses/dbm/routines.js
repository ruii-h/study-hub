// MySQL's programming layer on the in-browser engine: user variables, stored procedures and functions (DECLARE, SET, IF, CASE, WHILE,
// REPEAT, LOOP, cursors, handlers, SIGNAL, OUT parameters) and triggers (BEFORE/AFTER, NEW/OLD, SIGNAL).
// SQLite has none of this, so the bodies are parsed here and run by a small interpreter; every plain SQL statement inside them is
// handed to the engine with the variables filled in. A trigger is a real SQLite trigger that calls back into this file.
import { blankComments, convertStmt } from './mysql.js';

// ── errors and control flow ───────────────────────────────────────────────────
class MyErr extends Error {
  constructor(errno, sqlstate, text) { super(`${errno} (${sqlstate}): ${text}`); this.errno = errno; this.sqlstate = sqlstate; this.text = text; }
}
const SQLITE_CODES = [[/UNIQUE constraint|PRIMARY KEY/i, 1062, '23000'], [/FOREIGN KEY/i, 1452, '23000'], [/no such table/i, 1146, '42S02'], [/no such column/i, 1054, '42S22'], [/NOT NULL constraint/i, 1048, '23000']];
function asMyErr(e) {
  if (e instanceof MyErr) return e;
  const msg = e?.message ?? String(e), m = /^(\d+) \((\w{5})\): ([\s\S]*)$/.exec(msg);
  if (m) return new MyErr(+m[1], m[2], m[3]);
  const known = SQLITE_CODES.find(([re]) => re.test(msg));
  return new MyErr(known?.[1] ?? 1105, known?.[2] ?? 'HY000', msg);
}
class Leave { constructor(label) { this.label = label; } }
class Iterate { constructor(label) { this.label = label; } }
class Return { constructor(value) { this.value = value; } }
class ExitBlock { constructor(scope) { this.scope = scope; } }
const isFlow = (e) => e instanceof Leave || e instanceof Iterate || e instanceof Return || e instanceof ExitBlock;
const MAX_STEPS = 200000, MAX_DEPTH = 25;

// ── tokens ────────────────────────────────────────────────────────────────────
/** k: w word, s string, n number, b `name`, u @variable, y symbol. ws is the space before the token, r its text as typed. */
function tokenize(sql) {
  const out = [], n = sql.length;
  let i = 0, ws = '';
  const push = (k, s, v, extra) => { out.push({ k, v, r: sql.slice(s, i), ws, ...extra }); ws = ''; };
  while (i < n) {
    const c = sql[i], s = i;
    if (/\s/.test(c)) { while (i < n && /\s/.test(sql[i])) i++; ws += sql.slice(s, i); continue; }
    if (c === "'" || c === '"') {
      let v = '';
      for (i++; i < n; i++) {
        const ch = sql[i];
        if (ch === '\\') { i++; const e = sql[i]; v += e === 'n' ? '\n' : e === 't' ? '\t' : e === '0' ? '\0' : e; }
        else if (ch === c) { if (sql[i + 1] === c) { v += c; i++; } else break; }
        else v += ch;
      }
      i++; push('s', s, v); continue;
    }
    if (c === '`') { i++; while (i < n && sql[i] !== '`') i++; i++; push('b', s, sql.slice(s + 1, i - 1)); continue; }
    if (c === '@') { i++; if (sql[i] === '@') i++; while (i < n && /[\w.$]/.test(sql[i])) i++; push('u', s, sql.slice(s, i).toLowerCase()); continue; }
    if (/[A-Za-z_]/.test(c)) { while (i < n && /\w/.test(sql[i])) i++; const w = sql.slice(s, i); push('w', s, w, { u: w.toUpperCase() }); continue; }
    if (/\d/.test(c) || (c === '.' && /\d/.test(sql[i + 1] ?? ''))) { while (i < n && /[\d.]/.test(sql[i])) i++; push('n', s, sql.slice(s, i)); continue; }
    const two = sql.slice(i, i + 3) === '<=>' ? '<=>' : sql.slice(i, i + 2);
    i += [':=', '<=', '>=', '<>', '!=', '||', '&&', '<=>'].includes(two) ? two.length : 1;
    push('y', s, sql.slice(s, i));
  }
  return out;
}
const isSym = (t, v) => t?.k === 'y' && t.v === v;
const isWord = (t, ...u) => t?.k === 'w' && (!u.length || u.includes(t.u));

/** Tokens split at the commas that are not inside brackets. */
function splitTop(toks) {
  const parts = [[]]; let d = 0;
  for (const t of toks) {
    if (isSym(t, '(')) d++; else if (isSym(t, ')')) d--;
    if (d === 0 && isSym(t, ',')) parts.push([]); else parts.at(-1).push(t);
  }
  return parts.filter((p) => p.length);
}

// ── parser: tokens to a tree of statements ────────────────────────────────────
class Parser {
  constructor(tk) { this.tk = tk; this.p = 0; }
  peek(k = 0) { return this.tk[this.p + k]; }
  expect(...u) { const t = this.tk[this.p]; if (!isWord(t, ...u)) throw new Error(`Syntax error near '${t?.r ?? 'end of text'}': expected ${u.join(' or ')}`); this.p++; return t; }
  semi() { if (isSym(this.peek(), ';')) this.p++; }
  /** Tokens up to (not including) a word at bracket level 0, ignoring CASE ... END pairs. */
  until(...stop) {
    const a = this.p; let paren = 0, cs = 0;
    for (; this.p < this.tk.length; this.p++) {
      const t = this.tk[this.p];
      if (isSym(t, '(')) paren++; else if (isSym(t, ')')) paren--;
      else if (t.k === 'w' && paren === 0) { if (t.u === 'CASE') cs++; else if (t.u === 'END' && cs > 0) cs--; else if (cs === 0 && stop.includes(t.u)) break; }
    }
    return this.tk.slice(a, this.p);
  }
  untilSemi() {
    const a = this.p; let paren = 0;
    for (; this.p < this.tk.length; this.p++) {
      const t = this.tk[this.p];
      if (isSym(t, '(')) paren++; else if (isSym(t, ')')) paren--; else if (paren === 0 && isSym(t, ';')) break;
    }
    const got = this.tk.slice(a, this.p); this.semi(); return got;
  }
  list(...stop) {
    const out = [];
    while (this.p < this.tk.length && !isWord(this.peek(), ...stop)) { if (isSym(this.peek(), ';')) { this.p++; continue; } out.push(this.stmt()); }
    return out;
  }
  endLabel(label) { if (label && isWord(this.peek()) && this.peek().v.toLowerCase() === label) this.p++; }
  stmt() {
    let label = null;
    if (this.peek()?.k === 'w' && isSym(this.peek(1), ':')) { label = this.peek().v.toLowerCase(); this.p += 2; }
    const t = this.peek();
    if (!t) throw new Error('Syntax error: unexpected end of the routine body');
    if (t.k !== 'w') return { t: 'sql', toks: this.untilSemi() };
    switch (t.u) {
      case 'BEGIN': { this.p++; const body = this.list('END'); this.expect('END'); this.endLabel(label); this.semi(); return { t: 'block', label, body }; }
      case 'IF': {
        this.p++; const branches = []; let els = null;
        let cond = this.until('THEN'); this.expect('THEN');
        for (;;) {
          branches.push({ cond, body: this.list('ELSEIF', 'ELSE', 'END') });
          if (isWord(this.peek(), 'ELSEIF')) { this.p++; cond = this.until('THEN'); this.expect('THEN'); continue; }
          if (isWord(this.peek(), 'ELSE')) { this.p++; els = this.list('END'); }
          break;
        }
        this.expect('END'); this.expect('IF'); this.semi();
        return { t: 'if', branches, els };
      }
      case 'WHILE': { this.p++; const cond = this.until('DO'); this.expect('DO'); const body = this.list('END'); this.expect('END'); this.expect('WHILE'); this.endLabel(label); this.semi(); return { t: 'while', label, cond, body }; }
      case 'REPEAT': { this.p++; const body = this.list('UNTIL'); this.expect('UNTIL'); const cond = this.until('END'); this.expect('END'); this.expect('REPEAT'); this.endLabel(label); this.semi(); return { t: 'repeat', label, cond, body }; }
      case 'LOOP': { this.p++; const body = this.list('END'); this.expect('END'); this.expect('LOOP'); this.endLabel(label); this.semi(); return { t: 'loop', label, body }; }
      case 'CASE': {
        this.p++; const subject = isWord(this.peek(), 'WHEN') ? null : this.until('WHEN'); const whens = []; let els = null;
        while (isWord(this.peek(), 'WHEN')) { this.p++; const v = this.until('THEN'); this.expect('THEN'); whens.push({ v, body: this.list('WHEN', 'ELSE', 'END') }); }
        if (isWord(this.peek(), 'ELSE')) { this.p++; els = this.list('END'); }
        this.expect('END'); this.expect('CASE'); this.semi();
        return { t: 'case', subject, whens, els };
      }
      case 'LEAVE': case 'ITERATE': { this.p++; const l = this.peek().v.toLowerCase(); this.p++; this.semi(); return { t: t.u === 'LEAVE' ? 'leave' : 'iterate', label: l }; }
      case 'RETURN': { this.p++; return { t: 'return', expr: this.untilSemi() }; }
      case 'DECLARE': return this.declare();
      case 'SET': { this.p++; return { t: 'set', items: splitTop(this.untilSemi()).map(assignment).filter(Boolean) }; }
      case 'CALL': {
        this.p++; const toks = this.untilSemi(), name = toks[0].v, open = toks.findIndex((x) => isSym(x, '('));
        return { t: 'call', name, args: open < 0 ? [] : splitTop(toks.slice(open + 1, toks.findLastIndex((x) => isSym(x, ')')))) };
      }
      case 'SIGNAL': { this.p++; return signal(this.untilSemi()); }
      case 'OPEN': case 'CLOSE': { this.p++; const name = this.peek().v.toLowerCase(); this.p++; this.semi(); return { t: t.u.toLowerCase(), name }; }
      case 'FETCH': {
        this.p++; if (isWord(this.peek(), 'NEXT')) this.p++; if (isWord(this.peek(), 'FROM')) this.p++;
        const name = this.peek().v.toLowerCase(); this.p++; this.expect('INTO');
        return { t: 'fetch', name, into: splitTop(this.untilSemi()).map((x) => x[0]) };
      }
      default: return { t: 'sql', toks: this.untilSemi() };
    }
  }
  declare() {
    this.p++;
    if (isWord(this.peek(), 'CONTINUE', 'EXIT', 'UNDO')) {
      const kind = this.peek().u === 'CONTINUE' ? 'CONTINUE' : 'EXIT'; this.p++; this.expect('HANDLER'); this.expect('FOR');
      const conds = [];
      for (;;) {
        const t = this.peek();
        if (isWord(t, 'NOT')) { this.p += 2; conds.push('NOT FOUND'); }
        else if (isWord(t, 'SQLEXCEPTION', 'SQLWARNING')) { this.p++; conds.push(t.u); }
        else if (isWord(t, 'SQLSTATE')) { this.p++; if (isWord(this.peek(), 'VALUE')) this.p++; conds.push('S:' + this.peek().v); this.p++; }
        else if (t?.k === 'n') { this.p++; conds.push('E:' + t.v); }
        else { this.p++; conds.push('SQLEXCEPTION'); }
        if (isSym(this.peek(), ',')) { this.p++; continue; }
        break;
      }
      return { t: 'handler', kind, conds, stmt: this.stmt() };
    }
    if (this.peek(1)?.k === 'w' && isWord(this.peek(1), 'CURSOR')) {
      const name = this.peek().v.toLowerCase(); this.p += 2; this.expect('FOR');
      return { t: 'cursor', name, sel: this.untilSemi() };
    }
    const toks = this.untilSemi(), names = [];
    let i = 0;
    while (toks[i]) { names.push(toks[i].v.toLowerCase()); i++; if (isSym(toks[i], ',')) i++; else break; }
    const def = toks.findIndex((x) => isWord(x, 'DEFAULT'));
    return { t: 'declare', names, def: def < 0 ? null : toks.slice(def + 1) };
  }
}
function assignment(toks) {
  const i = toks.findIndex((x) => isSym(x, '=') || isSym(x, ':='));
  return i < 0 ? null : { target: toks.slice(0, i), expr: toks.slice(i + 1) };
}
function signal(toks) {
  const at = toks.findIndex((x) => isWord(x, 'SQLSTATE')); let k = at + 1;
  if (isWord(toks[k], 'VALUE')) k++;
  const node = { t: 'signal', state: toks[k]?.v ?? '45000', msg: null, errno: 1644 };
  const set = toks.findIndex((x) => isWord(x, 'SET'));
  if (set >= 0) for (const { target, expr } of splitTop(toks.slice(set + 1)).map(assignment).filter(Boolean)) {
    if (/^MESSAGE_TEXT$/i.test(target[0]?.v)) node.msg = expr;
    else if (/^MYSQL_ERRNO$/i.test(target[0]?.v)) node.errno = +expr[0].v;
  }
  return node;
}

// ── state of one database ─────────────────────────────────────────────────────
const STATES = new WeakMap();
function stateOf(db) {
  let st = STATES.get(db);
  if (st) return st;
  st = { procs: new Map(), funcs: new Map(), triggers: new Map(), vars: new Map(), muted: 0, pending: null, arity: new Set(), g: { steps: 0, depth: 0 } };
  STATES.set(db, st);
  db.create_function('ROW_COUNT', () => db.getRowsModified());
  db.create_function('LAST_INSERT_ID', () => db.exec('SELECT last_insert_rowid()')[0].values[0][0]);
  db.create_function('__apply', (table, rowid) => { flush(db, st, table, rowid); return null; });
  return st;
}
const newScope = (parent) => ({ vars: new Map(), parent, handlers: [], cursors: new Map() });
const findScope = (scope, name) => { for (let s = scope; s; s = s.parent) if (s.vars.has(name)) return s; return null; };
const mkCtx = (db, st, out = []) => ({ db, st, out, rec: null, q: { v: false } });

// ── running SQL with the variables filled in ──────────────────────────────────
const lit = (v) => v === null || v === undefined ? 'NULL' : typeof v === 'number' ? (v < 0 ? `(${v})` : String(v)) : typeof v === 'boolean' ? (v ? '1' : '0') : `'${String(v).replace(/'/g, "''")}'`;

/** A word right after another word (FROM campaign c) is a table or column alias, not a variable. */
const BEFORE_EXPR = new Set(['SELECT', 'WHERE', 'AND', 'OR', 'XOR', 'NOT', 'ON', 'BY', 'IN', 'LIKE', 'IS', 'THEN', 'ELSE', 'WHEN', 'SET', 'VALUES', 'LIMIT', 'OFFSET', 'HAVING', 'BETWEEN', 'CASE', 'DISTINCT', 'DIV', 'MOD', 'ALL', 'ANY', 'SOME', 'EXISTS', 'INTERVAL', 'RETURN', 'IF', 'UNTIL', 'WHILE']);
const isAlias = (prev) => prev?.k === 'b' || (prev?.k === 'w' && !BEFORE_EXPR.has(prev.u));

/** The tokens as SQL text, with variables, parameters and NEW./OLD. columns replaced by their values. */
function render(ctx, scope, toks) {
  let out = '';
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i], prev = toks[i - 1], next = toks[i + 1];
    let text = t.r;
    if (t.k === 'u') text = lit(ctx.st.vars.get(t.v) ?? null);
    else if (t.k === 'w' && !isSym(prev, '.') && !isWord(prev, 'AS')) {
      if ((t.u === 'NEW' || t.u === 'OLD') && ctx.rec?.[t.u] && isSym(next, '.') && toks[i + 2] && (toks[i + 2].k === 'w' || toks[i + 2].k === 'b')) {
        const rec = ctx.rec[t.u], col = toks[i + 2].v.toLowerCase();
        if (col in rec) { text = lit(rec[col]); i += 2; }
      } else if (!isSym(next, '(') && !isSym(next, '.') && !isAlias(prev)) {
        const sc = findScope(scope, t.v.toLowerCase());
        if (sc) text = lit(sc.vars.get(t.v.toLowerCase()));
      }
    }
    out += t.ws + text;
  }
  return out;
}

const evalValue = (ctx, scope, toks) => {
  if (!toks.length) return null;
  const r = ctx.db.exec('SELECT ' + convertStmt(render(ctx, scope, toks)));
  return r[0]?.values[0][0] ?? null;
};
const truthy = (v) => v !== null && v !== undefined && v !== 0 && v !== '0' && v !== '';

function assign(ctx, scope, target, value) {
  const t = target[0];
  if (t.k === 'u') { ctx.st.vars.set(t.v, value); return; }
  if ((t.u === 'NEW' || t.u === 'OLD') && isSym(target[1], '.') && ctx.rec?.[t.u]) {
    const col = target[2].v.toLowerCase(); ctx.rec[t.u][col] = value; ctx.rec.changed.add(col); return;
  }
  const sc = findScope(scope, t.v.toLowerCase());
  if (sc) sc.vars.set(t.v.toLowerCase(), value);
}

/** SELECT ... INTO a, b: the variable names are taken out of the statement and returned. */
function takeInto(toks) {
  if (!isWord(toks[0], 'SELECT')) return { toks, into: null };
  let d = 0;
  for (let i = 0; i < toks.length; i++) {
    if (isSym(toks[i], '(')) d++; else if (isSym(toks[i], ')')) d--;
    else if (d === 0 && isWord(toks[i], 'INTO')) {
      let j = i + 1; const into = [];
      for (;;) { if (toks[j] && (toks[j].k === 'u' || toks[j].k === 'w')) { into.push(toks[j]); j++; } else break; if (isSym(toks[j], ',')) j++; else break; }
      return { toks: [...toks.slice(0, i), ...toks.slice(j)], into };
    }
  }
  return { toks, into: null };
}

/** In SELECT @a, @b the columns are called @a and @b. */
function nameUserVars(toks) {
  if (!isWord(toks[0], 'SELECT')) return toks;
  const end = toks.findIndex((t) => isWord(t, 'FROM', 'WHERE', 'INTO'));
  const head = end < 0 ? toks : toks.slice(0, end), tail = end < 0 ? [] : toks.slice(end), out = [];
  let from = 1;
  const flushItem = (to) => {
    const item = head.slice(from, to);
    out.push(...item);
    if (item.length === 1 && item[0].k === 'u') out.push({ k: 'raw', r: ` AS "${item[0].v}"`, ws: '' });
  };
  out.push(head[0]);
  let d = 0;
  for (let i = 1; i < head.length; i++) {
    if (isSym(head[i], '(')) d++; else if (isSym(head[i], ')')) d--;
    else if (d === 0 && isSym(head[i], ',')) { flushItem(i); out.push(head[i]); from = i + 1; }
  }
  flushItem(head.length);
  return [...out, ...tail];
}

function execSql(ctx, scope, node) {
  const { toks, into } = takeInto(node.toks);
  if (!toks.length) return;
  if (isWord(toks[0], 'DELIMITER')) return;
  const text = convertStmt(render(ctx, scope, nameUserVars(toks)).trim());
  if (!text) return;
  const sets = ctx.db.exec(text);
  const isSelect = /^\s*\(?\s*(SELECT|WITH|SHOW|PRAGMA)\b/i.test(text);
  if (into) {
    const row = sets[0]?.values[0];
    if (!row) { notFound(ctx, scope, false); return; }
    into.forEach((v, i) => assign(ctx, scope, [v], row[i] ?? null));
    return;
  }
  if (isSelect) ctx.q.v = true;
  ctx.out.push(...sets.map((r) => ({ columns: r.columns, values: r.values })));
}

// ── running statements ────────────────────────────────────────────────────────
const matches = (c, e) => c === 'SQLEXCEPTION' ? !/^0[012]/.test(e.sqlstate) : c === 'SQLWARNING' ? e.sqlstate.startsWith('01') : c === 'NOT FOUND' ? e.sqlstate.startsWith('02')
  : c.startsWith('S:') ? e.sqlstate === c.slice(2) : c.startsWith('E:') ? String(e.errno) === c.slice(2) : false;
function findHandler(scope, e) {
  for (let s = scope; s; s = s.parent) for (const h of s.handlers) if (h.conds.some((c) => matches(c, e))) return { ...h, scope: s };
  return null;
}
function useHandler(ctx, h) {
  runNode(ctx, h.scope, h.stmt);
  if (h.kind === 'EXIT') throw new ExitBlock(h.scope);
}
/** A SELECT INTO or FETCH found no row: the NOT FOUND handler runs, or (FETCH only) it is an error. */
function notFound(ctx, scope, hard) {
  const e = new MyErr(1329, '02000', 'No data - zero rows fetched, selected, or processed');
  const h = findHandler(scope, e);
  if (h) useHandler(ctx, h); else if (hard) throw e;
}
function tick(ctx) {
  if (++ctx.st.g.steps > MAX_STEPS) throw new MyErr(1105, 'HY000', 'Stopped: the loop ran more than 200,000 times (is the exit condition ever true?)');
}

function runList(ctx, scope, list) {
  for (const n of list) {
    try { runNode(ctx, scope, n); }
    catch (e) {
      if (isFlow(e)) throw e;
      const h = findHandler(scope, asMyErr(e));
      if (!h) throw e;
      useHandler(ctx, h);
    }
  }
}

function loop(ctx, scope, n, body, test) {
  for (;;) {
    tick(ctx);
    if (test && !test()) return;
    try { runList(ctx, scope, body); }
    catch (e) {
      if (e instanceof Leave && e.label === n.label) return;
      if (e instanceof Iterate && e.label === n.label) { if (n.t === 'repeat' && truthy(evalValue(ctx, scope, n.cond))) return; continue; }
      throw e;
    }
    if (n.t === 'repeat' && truthy(evalValue(ctx, scope, n.cond))) return;
  }
}

function runNode(ctx, scope, n) {
  switch (n.t) {
    case 'sql': return execSql(ctx, scope, n);
    case 'block': {
      const inner = newScope(scope);
      try { runList(ctx, inner, n.body); }
      catch (e) { if ((e instanceof ExitBlock && e.scope === inner) || (e instanceof Leave && e.label === n.label)) return; throw e; }
      return;
    }
    case 'declare': for (const name of n.names) scope.vars.set(name, n.def ? evalValue(ctx, scope, n.def) : null); return;
    case 'handler': scope.handlers.push(n); return;
    case 'cursor': scope.cursors.set(n.name, { sel: n.sel, rows: null, i: 0 }); return;
    case 'open': { const c = cursorOf(scope, n.name); c.rows = ctx.db.exec(convertStmt(render(ctx, scope, c.sel)))[0]?.values ?? []; c.i = 0; return; }
    case 'close': cursorOf(scope, n.name).rows = null; return;
    case 'fetch': {
      const c = cursorOf(scope, n.name);
      if (!c.rows || c.i >= c.rows.length) { notFound(ctx, scope, true); return; }
      const row = c.rows[c.i++]; n.into.forEach((v, i) => assign(ctx, scope, [v], row[i] ?? null));
      return;
    }
    case 'set': for (const it of n.items) assign(ctx, scope, it.target, evalValue(ctx, scope, it.expr)); return;
    case 'if': {
      for (const b of n.branches) if (truthy(evalValue(ctx, scope, b.cond))) return runList(ctx, scope, b.body);
      if (n.els) runList(ctx, scope, n.els);
      return;
    }
    case 'case': {
      const subject = n.subject ? evalValue(ctx, scope, n.subject) : null;
      for (const w of n.whens) {
        const hit = n.subject ? evalValue(ctx, scope, w.v) == subject : truthy(evalValue(ctx, scope, w.v));
        if (hit) return runList(ctx, scope, w.body);
      }
      if (n.els) runList(ctx, scope, n.els);
      return;
    }
    case 'while': return loop(ctx, scope, n, n.body, () => truthy(evalValue(ctx, scope, n.cond)));
    case 'repeat': case 'loop': return loop(ctx, scope, n, n.body, null);
    case 'leave': throw new Leave(n.label);
    case 'iterate': throw new Iterate(n.label);
    case 'return': throw new Return(evalValue(ctx, scope, n.expr));
    case 'signal': throw new MyErr(n.errno, n.state, n.msg ? String(evalValue(ctx, scope, n.msg)) : 'Unhandled user-defined exception condition');
    case 'call': return callProc(ctx, scope, n);
    default: throw new Error(`Cannot run '${n.t}'`);
  }
}
function cursorOf(scope, name) {
  for (let s = scope; s; s = s.parent) if (s.cursors.has(name)) return s.cursors.get(name);
  throw new MyErr(1325, '24000', `Cursor ${name} is not declared`);
}

// ── stored procedures and functions ───────────────────────────────────────────
function callProc(ctx, scope, n) {
  const st = ctx.st, proc = st.procs.get(n.name.toLowerCase());
  if (!proc) throw new MyErr(1305, '42000', `PROCEDURE ${n.name} does not exist`);
  if (n.args.length !== proc.params.length) throw new MyErr(1318, '42000', `Incorrect number of arguments for PROCEDURE ${n.name}; expected ${proc.params.length}, got ${n.args.length}`);
  if (st.g.depth >= MAX_DEPTH) throw new MyErr(1456, 'HY000', 'Recursive stored routines are nested too deeply');
  const inner = newScope(null);
  proc.params.forEach((p, i) => inner.vars.set(p.name, p.mode === 'OUT' ? null : evalValue(ctx, scope, n.args[i])));
  st.g.depth++;
  try { runNode({ ...ctx, rec: null }, inner, proc.body); }
  catch (e) { if (!(e instanceof Return)) throw e; }
  finally { st.g.depth--; }
  proc.params.forEach((p, i) => { if (p.mode !== 'IN' && n.args[i].length === 1) assign(ctx, scope, n.args[i], inner.vars.get(p.name)); });
}

function parseParams(toks) {
  return splitTop(toks).map((g) => {
    const has = isWord(g[0], 'IN', 'OUT', 'INOUT');
    return { mode: has ? g[0].u : 'IN', name: g[has ? 1 : 0].v.toLowerCase() };
  });
}
/** Words that may sit between the parameter list and the body of a routine. */
const CHARACTERISTICS = new Set(['DETERMINISTIC', 'NOT', 'LANGUAGE', 'SQL', 'CONTAINS', 'NO', 'READS', 'MODIFIES', 'DATA', 'SECURITY', 'DEFINER', 'INVOKER']);
function skipCharacteristics(p) {
  for (;;) {
    const t = p.peek();
    if (isWord(t, 'COMMENT')) p.p += 2;
    else if (t?.k === 'w' && CHARACTERISTICS.has(t.u)) p.p++;
    else return;
  }
}
function matchParen(toks, open) { let d = 0; for (let i = open; i < toks.length; i++) { if (isSym(toks[i], '(')) d++; else if (isSym(toks[i], ')') && --d === 0) return i; } throw new Error('Syntax error: missing )'); }

function createRoutine(db, st, raw, toks) {
  let i = 1;
  if (isWord(toks[i], 'OR')) i += 2;
  if (isWord(toks[i], 'DEFINER')) while (toks[i] && !isWord(toks[i], 'PROCEDURE', 'FUNCTION', 'TRIGGER')) i++;
  const kind = toks[i].u; i++;
  if (isWord(toks[i], 'IF')) i += 3;
  if (kind === 'TRIGGER') return createTrigger(db, st, raw, toks, i);
  const name = toks[i].v, open = i + 1;
  if (!isSym(toks[open], '(')) throw new Error(`Syntax error near '${toks[open]?.r ?? ''}': expected ( after ${name}`);
  const close = matchParen(toks, open), params = parseParams(toks.slice(open + 1, close));
  const p = new Parser(toks); p.p = close + 1;
  if (kind === 'FUNCTION') { p.expect('RETURNS'); p.p++; if (isSym(p.peek(), '(')) p.p = matchParen(toks, p.p) + 1; }
  skipCharacteristics(p);
  const body = p.stmt();
  const def = { name, params, body, raw };
  if (kind === 'PROCEDURE') { st.procs.set(name.toLowerCase(), def); return; }
  st.funcs.set(name.toLowerCase(), def);
  const ps = params.map((_, k) => 'a' + k).join(',');
  const run = (args) => {
    const scope = newScope(null); params.forEach((q, k) => scope.vars.set(q.name, args[k] ?? null));
    st.g.depth++;
    try { runNode(mkCtx(db, st), scope, body); return null; }
    catch (e) { if (e instanceof Return) return e.value; throw asMyErr(e).message; }
    finally { st.g.depth--; }
  };
  // eslint-disable-next-line no-new-func
  db.create_function(name, new Function('run', `return function (${ps}) { return run([${ps}]); }`)(run));
}

function dropRoutine(db, st, toks) {
  const kind = toks[1].u; let i = 2, ifExists = false;
  if (isWord(toks[i], 'IF')) { ifExists = true; i += 2; }
  const name = toks[i].v, key = name.toLowerCase();
  const store = kind === 'PROCEDURE' ? st.procs : kind === 'FUNCTION' ? st.funcs : st.triggers;
  if (!store.has(key)) { if (ifExists) return; throw new MyErr(kind === 'TRIGGER' ? 1360 : 1305, kind === 'TRIGGER' ? 'HY000' : '42000', `${kind} ${name} does not exist`); }
  store.delete(key);
  if (kind === 'TRIGGER') { db.run(`DROP TRIGGER IF EXISTS "${name}"; DROP TRIGGER IF EXISTS "${name}__apply"`); }
  if (kind === 'FUNCTION') db.create_function(name, () => { throw `1305 (42000): FUNCTION ${name} does not exist`; });
}

// ── triggers ──────────────────────────────────────────────────────────────────
const record = (cols, vals) => Object.fromEntries(cols.map((c, i) => [c.toLowerCase(), vals[i] ?? null]));

function createTrigger(db, st, raw, toks, i) {
  const name = toks[i].v, timing = toks[i + 1].u, event = toks[i + 2].u;
  if (!['BEFORE', 'AFTER'].includes(timing) || !['INSERT', 'UPDATE', 'DELETE'].includes(event) || !isWord(toks[i + 3], 'ON')) throw new Error(`Syntax error in CREATE TRIGGER ${name}: expected BEFORE|AFTER INSERT|UPDATE|DELETE ON table`);
  const table = toks[i + 4].v;
  const cols = db.exec(`PRAGMA table_info("${table}")`)[0]?.values.map((r) => r[1]);
  if (!cols) throw new MyErr(1146, '42S02', `Table '${table}' doesn't exist`);
  const p = new Parser(toks); p.p = i + 5; p.expect('FOR'); p.expect('EACH'); p.expect('ROW');
  if (isWord(p.peek(), 'FOLLOWS', 'PRECEDES')) p.p += 2;
  const body = p.stmt(), key = name.toLowerCase();
  const touchesNew = /\bSET\s+NEW\s*\./i.test(raw);
  st.triggers.set(key, { name, timing, event, table, cols, body, raw });
  db.run(`DROP TRIGGER IF EXISTS "${name}"; DROP TRIGGER IF EXISTS "${name}__apply"`);
  const ref = (w) => ['rowid', ...cols.map((c) => `"${c}"`)].map((c) => `${w}.${c}`);
  const args = event === 'INSERT' ? ref('NEW') : event === 'DELETE' ? ref('OLD') : [...ref('NEW').slice(0, 1), 'OLD.rowid', ...ref('NEW').slice(1), ...ref('OLD').slice(1)];
  const n = args.length + 1;
  if (!st.arity.has(n)) {
    st.arity.add(n);
    const ps = Array.from({ length: n }, (_, k) => 'a' + k).join(',');
    // eslint-disable-next-line no-new-func
    db.create_function('__trg' + n, new Function('fire', `return function (${ps}) { return fire([${ps}]); }`)((a) => fire(db, st, a)));
  }
  db.run(`CREATE TRIGGER "${name}" ${timing} ${event} ON "${table}" FOR EACH ROW BEGIN SELECT __trg${n}('${name.replace(/'/g, "''")}', ${args.join(', ')}); END`);
  // SQLite cannot change NEW itself, so a BEFORE trigger's SET NEW.x is written to the row right after it is stored
  if (timing === 'BEFORE' && event !== 'DELETE' && touchesNew) db.run(`CREATE TRIGGER "${name}__apply" AFTER ${event} ON "${table}" FOR EACH ROW BEGIN SELECT __apply('${table}', NEW.rowid); END`);
}

function flush(db, st, table, rowid) {
  const p = st.pending;
  if (!p || p.table.toLowerCase() !== String(table).toLowerCase()) return false;
  st.pending = null;
  st.muted++;
  try { db.exec(`UPDATE "${table}" SET ${p.sets.map(([c, v]) => `"${c}" = ${lit(v)}`).join(', ')} WHERE rowid = ${rowid}`); }
  finally { st.muted--; }
  return true;
}

/** Called by the SQLite trigger for every row. A thrown string becomes the statement's error message. */
function fire(db, st, args) {
  if (st.muted) return null;
  const def = st.triggers.get(String(args[0]).toLowerCase());
  if (!def) return null;
  const n = def.cols.length, rowid = args[1];
  let NEW = null, OLD = null;
  if (def.event === 'INSERT') NEW = record(def.cols, args.slice(2));
  else if (def.event === 'DELETE') OLD = record(def.cols, args.slice(2));
  else { NEW = record(def.cols, args.slice(3, 3 + n)); OLD = record(def.cols, args.slice(3 + n)); }
  if (def.timing === 'AFTER' && NEW && flush(db, st, def.table, rowid)) {
    NEW = record(def.cols, db.exec(`SELECT ${def.cols.map((c) => `"${c}"`).join(',')} FROM "${def.table}" WHERE rowid = ${rowid}`)[0]?.values[0] ?? []);
  }
  if (def.timing === 'BEFORE') st.pending = null;
  const ctx = mkCtx(db, st);
  ctx.rec = { NEW, OLD, changed: new Set() };
  st.g.depth++;
  try { runNode(ctx, newScope(null), def.body); }
  catch (e) { if (!isFlow(e)) throw asMyErr(e).message; }
  finally { st.g.depth--; }
  if (def.timing === 'BEFORE' && ctx.rec.changed.size) {
    const real = Object.fromEntries(def.cols.map((c) => [c.toLowerCase(), c]));
    st.pending = { table: def.table, sets: [...ctx.rec.changed].map((c) => [real[c], NEW[c]]) };
  }
  return null;
}

// ── SHOW ──────────────────────────────────────────────────────────────────────
function show(db, st, toks, raw) {
  const w = toks.slice(1, 4).map((t) => t.u ?? t.v);
  const rows = (columns, values) => [{ columns, values }];
  if (w[0] === 'TRIGGERS') {
    const live = new Set(db.exec("SELECT name FROM sqlite_master WHERE type='trigger'")[0]?.values.map((r) => r[0].toLowerCase()) ?? []);
    return rows(['Trigger', 'Event', 'Table', 'Timing', 'Statement'], [...st.triggers.values()].filter((t) => live.has(t.name.toLowerCase()))
      .map((t) => [t.name, t.event, t.table, t.timing, t.raw.slice(t.raw.search(/\bFOR\s+EACH\s+ROW\b/i) + 12).trim()]));
  }
  if ((w[0] === 'PROCEDURE' || w[0] === 'FUNCTION') && w[1] === 'STATUS') {
    const store = w[0] === 'PROCEDURE' ? st.procs : st.funcs;
    return rows(['Db', 'Name', 'Type', 'Definer'], [...store.values()].map((r) => ['course', r.name, w[0], 'root@localhost']));
  }
  if (w[0] === 'CREATE' && ['PROCEDURE', 'FUNCTION', 'TRIGGER'].includes(w[1])) {
    const name = (toks[3] ?? {}).v?.toLowerCase(), kind = w[1];
    const def = (kind === 'PROCEDURE' ? st.procs : kind === 'FUNCTION' ? st.funcs : st.triggers).get(name);
    if (!def) throw new MyErr(1305, '42000', `${kind} ${toks[3]?.v ?? ''} does not exist`);
    const label = kind[0] + kind.slice(1).toLowerCase();
    return rows([label, `Create ${label}`], [[def.name, def.raw]]);
  }
  throw new Error(`Unsupported: ${raw.split('\n')[0]}`);
}

// ── entry point ───────────────────────────────────────────────────────────────
/** Runs one MySQL statement. Returns { sets, query } like a database would; throws with the message a MySQL client would show. */
export function runMySQL(db, raw) {
  const st = stateOf(db), text = blankComments(raw).trim().replace(/;\s*$/, '');
  if (!text) return { sets: [], query: false };
  const toks = tokenize(text), first = toks[0];
  st.g.steps = 0; st.g.depth = 0;
  if (isWord(first, 'CREATE') && toks.slice(1, 8).some((t) => isWord(t, 'PROCEDURE', 'FUNCTION', 'TRIGGER'))) { createRoutine(db, st, text, toks); return { sets: [], query: false }; }
  if (isWord(first, 'DROP') && isWord(toks[1], 'PROCEDURE', 'FUNCTION', 'TRIGGER')) { dropRoutine(db, st, toks); return { sets: [], query: false }; }
  if (isWord(first, 'SHOW') && isWord(toks[1], 'TRIGGERS', 'PROCEDURE', 'FUNCTION', 'CREATE') && (!isWord(toks[1], 'CREATE') || isWord(toks[2], 'PROCEDURE', 'FUNCTION', 'TRIGGER'))) return { sets: show(db, st, toks, text), query: true };
  const ctx = mkCtx(db, st), node = isWord(first, 'SET', 'CALL') ? new Parser(toks).stmt() : { t: 'sql', toks };
  try { runNode(ctx, newScope(null), node); }
  catch (e) { if (e instanceof Return || e instanceof Leave || e instanceof Iterate || e instanceof ExitBlock) return { sets: ctx.out, query: ctx.q.v }; throw e; }
  return { sets: ctx.out, query: ctx.q.v || /^\s*(SELECT|WITH)\b/i.test(text) };
}
