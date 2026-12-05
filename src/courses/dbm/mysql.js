// Runs MySQL-style statements on the in-browser engine (SQLite compiled to WebAssembly).
// ── MySQL → SQLite transpiler ─────────────────────────────────────────────────
// Procedure registry persists for the page session so CALL works after CREATE PROCEDURE
const _procStore = {};

// Comments go first: a ";" or a quote inside one would otherwise split or swallow the statement after it
const _noComments = (sql) => sql.replace(/('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|--[^\n]*|\/\*[\s\S]*?\*\//g, (_, str) => str || '');

export function mysqlToSqlite(rawSql) {
  const blocks = _splitMySQLBlocks(_noComments(rawSql));
  const out = [];
  for (const block of blocks) {
    const t = block.trim();
    if (!t) continue;
    if (/^CREATE\s+(?:\w+=\S+\s+)?PROCEDURE\b/i.test(t)) {
      const proc = _parseProc(t);
      if (proc) { _procStore[proc.name.toUpperCase()] = proc; out.push(`-- ✓ Procedure '${proc.name}' registered`); }
      continue;
    }
    if (/^CALL\s+\w/i.test(t)) { out.push(..._execCall(t)); continue; }
    if (/^CREATE\s+(?:OR\s+REPLACE\s+)?(?:\w+=\S+\s+)?TRIGGER\b/i.test(t)) { out.push(_convertTrigger(t)); continue; }
    if (/^SELECT\s+@\w/i.test(t)) continue;
    if (/^DROP\s+PROCEDURE\b/i.test(t)) { out.push('-- DROP PROCEDURE (MySQL-only, skipped)'); continue; }
    if (/^SHOW\s+(TRIGGERS|PROCEDURE)/i.test(t)) { out.push(`-- ${t.split('\n')[0]} (MySQL-only, skipped)`); continue; }
    const c = _convertStmt(t);
    if (c.trim()) out.push(c);
  }
  let result = out.filter(Boolean).join(';\n\n').trim();
  // (no auto-alter needed for AdSphere schema)
  return result;
}

// Split SQL honouring DELIMITER changes — procedure/trigger bodies become one block
function _splitMySQLBlocks(sql) {
  const result = []; let delim = ';', buf = '';
  for (const line of sql.split('\n')) {
    const tr = line.trim();
    const dm = tr.match(/^DELIMITER\s+(\S+)\s*$/i);
    if (dm) { if (buf.trim()) result.push(..._splitSemi(buf)); buf = ''; delim = dm[1]; continue; }
    buf += line + '\n';
    if (delim !== ';' && tr.replace(/--.*$/, '').trimEnd().endsWith(delim)) {
      result.push(buf.trim()); buf = '';
    }
  }
  if (buf.trim()) result.push(..._splitSemi(buf));
  return result.filter(s => s.trim());
}

// Split by ; respecting string literals and parentheses depth
function _splitSemi(sql) {
  const stmts = []; let cur = '', depth = 0, inStr = false, strCh = '';
  for (let i = 0; i < sql.length; i++) {
    const c = sql[i];
    if (inStr) { cur += c; if (c === strCh && sql[i-1] !== '\\') inStr = false; }
    else if (c === "'" || c === '"') { inStr = true; strCh = c; cur += c; }
    else if (c === '(') { depth++; cur += c; }
    else if (c === ')') { depth--; cur += c; }
    else if (c === ';' && depth === 0) { if (cur.trim()) stmts.push(cur.trim()); cur = ''; }
    else cur += c;
  }
  if (cur.trim()) stmts.push(cur.trim());
  return stmts;
}

// Split by ; respecting BEGIN...END blocks so trigger bodies aren't broken
function _splitTopLevel(sql) {
  const stmts = [];
  let cur = '', parenD = 0, blockD = 0, inStr = false, strCh = '';
  for (let i = 0; i < sql.length; i++) {
    const c = sql[i];
    if (inStr) { cur += c; if (c === strCh && sql[i-1] !== '\\') inStr = false; continue; }
    if (c === "'" || c === '"') { inStr = true; strCh = c; cur += c; continue; }
    if (c === '(') { parenD++; cur += c; continue; }
    if (c === ')') { parenD--; cur += c; continue; }
    if (parenD === 0) {
      if (/^BEGIN\b/i.test(sql.slice(i))) { blockD++; cur += 'BEGIN'; i += 4; continue; }
      if (blockD > 0 && /^END\b/i.test(sql.slice(i))) { blockD--; cur += 'END'; i += 2; continue; }
    }
    if (c === ';' && parenD === 0 && blockD === 0) { if (cur.trim()) stmts.push(cur.trim()); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim()) stmts.push(cur.trim());
  return stmts;
}

// Parse CREATE PROCEDURE block into { name, params, body }
function _parseProc(block) {
  const nm = block.match(/CREATE\s+(?:\w+=\S+\s+)?PROCEDURE\s+(?:IF\s+NOT\s+EXISTS\s+)?(\w+)\s*\(/i);
  if (!nm) return null;
  const name = nm[1];
  const parenOpen = nm.index + nm[0].length; // index after opening (

  // Walk forward with balanced paren tracking — handles CHAR(8), DECIMAL(5,2) etc.
  let depth = 1, pos = parenOpen;
  while (pos < block.length && depth > 0) {
    if (block[pos] === '(') depth++;
    else if (block[pos] === ')') depth--;
    pos++;
  }
  const paramsStr = block.slice(parenOpen, pos - 1);
  const params = paramsStr.split(',').map(p => {
    const pm = p.trim().match(/^(IN|OUT|INOUT)\s+(\w+)/i);
    return pm ? { mode: pm[1].toUpperCase(), name: pm[2] } : null;
  }).filter(Boolean);

  // Everything after the closing paren
  const afterParams = block.slice(pos).replace(/^\s*;?\s*/, '').trim();
  const bi = afterParams.search(/\bBEGIN\b/i);
  let body;
  if (bi >= 0) {
    const insideLines = afterParams.slice(bi + 5).split('\n');
    let bdepth = 1, bodyLines = [];
    for (const l of insideLines) {
      const up = l.trim().toUpperCase();
      const compound = /^END\s+(?:IF|WHILE|LOOP|CASE|REPEAT|FOR)\b/.test(up);
      if (/^BEGIN\b/.test(up)) bdepth++;
      else if (/^END\b/.test(up) && !compound) { bdepth--; if (bdepth === 0) break; }
      if (bdepth > 0) bodyLines.push(l);
    }
    body = bodyLines.join('\n').trim();
  } else {
    body = afterParams.replace(/\s*END\b.*$/i, '').trim();
  }
  return { name, params, body };
}

// Execute a CALL statement using the proc registry
function _execCall(callStmt) {
  const m = callStmt.replace(/;$/, '').match(/^CALL\s+(\w+)\s*\(([^)]*)\)/i);
  if (!m) return [`-- Cannot parse CALL: ${callStmt}`];
  const proc = _procStore[m[1].toUpperCase()];
  if (!proc) return [`-- Procedure '${m[1]}' not found — run CREATE PROCEDURE first`];
  const args = _splitArgs(m[2]);
  const subs = {};
  proc.params.filter(p => p.mode !== 'OUT').forEach((p, i) => { if (args[i] != null) subs[p.name.toUpperCase()] = args[i].trim(); });
  return _runBody(proc.body, subs);
}

function _splitArgs(str) {
  const args = []; let cur = '', d = 0;
  for (const c of str) {
    if (c === '(') d++; else if (c === ')') d--;
    else if (c === ',' && d === 0) { args.push(cur.trim()); cur = ''; continue; }
    cur += c;
  }
  args.push(cur.trim()); return args;
}

// Execute a procedure body with IN param substitution
function _runBody(body, subs) {
  const lines = body.split('\n').map(l => l.trim());
  const stmts = [], locals = {};
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line || /^--/.test(line)) { i++; continue; }
    // DECLARE
    if (/^DECLARE\s+/i.test(line)) {
      const dm = line.match(/^DECLARE\s+(\w+)[\s\S]*?(?:DEFAULT\s+([\S]+?))?;?\s*$/i);
      if (dm) locals[dm[1].toUpperCase()] = dm[2]?.replace(/;$/, '') ?? null;
      i++; continue;
    }
    // SET local var (not @) — collect multi-line (e.g. SET l_mark = (\n  SELECT ...\n))
    if (/^SET\s+(?!@)\w+\s*=/i.test(line)) {
      let setStmt = line;
      while (!setStmt.trimEnd().endsWith(';') && i + 1 < lines.length) { i++; setStmt += ' ' + lines[i]; }
      setStmt = setStmt.replace(/;$/, '').trim();
      const sm = setStmt.match(/^SET\s+(\w+)\s*=\s*([\s\S]+)$/i);
      if (sm) locals[sm[1].toUpperCase()] = sm[2].trim();
      i++; continue;
    }
    // IF block — collect all lines to END IF
    if (/^IF\s+/i.test(line)) {
      let depth = 1, j = i + 1, ifLines = [line];
      while (j < lines.length && depth > 0) {
        const lu = lines[j].toUpperCase();
        if (/^IF\s+/.test(lu)) depth++;
        if (/^END\s+IF/.test(lu)) depth--;
        ifLines.push(lines[j]); j++;
      }
      stmts.push(..._execIf(ifLines, subs, locals));
      i = j; continue;
    }
    // WHILE block — skip
    if (/^WHILE\s+/i.test(line)) {
      let depth = 1, j = i + 1;
      while (j < lines.length && depth > 0) {
        const lu = lines[j].toUpperCase();
        if (/^WHILE\s+/.test(lu)) depth++;
        if (/^END\s+WHILE/.test(lu)) depth--;
        j++;
      }
      stmts.push('-- WHILE loop (MySQL-only, omitted — run equivalent SQL manually)');
      i = j; continue;
    }
    // Collect multi-line statement
    let stmt = line;
    while (!stmt.trimEnd().endsWith(';') && i + 1 < lines.length) { i++; stmt += ' ' + lines[i]; }
    stmt = stmt.replace(/;$/, '').trim();
    // SELECT … INTO var FROM … → track local var expr, keep as plain SELECT
    const si = stmt.match(/^(SELECT\s+.+?)\s+INTO\s+(\w+)\s+(FROM[\s\S]+)$/i);
    if (si) { locals[si[2].toUpperCase()] = `(${si[1]} ${si[3]})`; stmt = si[1] + ' ' + si[3]; }
    stmt = _subVars(stmt, subs, locals);
    stmt = _convertStmt(stmt);
    if (stmt.trim()) stmts.push(stmt.trim());
    i++;
  }
  return stmts;
}

// Evaluate an IF/THEN/ELSE block with known param values
function _execIf(ifLines, subs, locals) {
  // Parse: IF cond THEN ... [ELSE ...] END IF
  // Collect condition, then-lines, else-lines by tracking depth
  let cond = '', thenLines = [], elseLines = [], part = 'start', depth = 0;
  for (const line of ifLines) {
    const lu = line.toUpperCase().trim();
    if (part === 'start') {
      const tm = line.match(/^IF\s+([\s\S]+?)\s+THEN\s*$/i);
      if (tm) { cond = tm[1].trim(); part = 'then'; continue; }
      // Condition spans multiple lines ending with THEN
      if (/\bTHEN\s*$/.test(line)) { cond += ' ' + line.replace(/\bTHEN\s*$/i, '').trim(); part = 'then'; continue; }
      cond += ' ' + line;
    } else if (part === 'then') {
      if (/^IF\s+/.test(lu)) depth++;
      if (/^END\s+IF/.test(lu) && depth === 0) { part = 'done'; continue; }
      if (/^END\s+IF/.test(lu)) depth--;
      if (/^ELSE\s*$/.test(lu) && depth === 0) { part = 'else'; continue; }
      thenLines.push(line);
    } else if (part === 'else') {
      if (/^IF\s+/.test(lu)) depth++;
      if (/^END\s+IF/.test(lu) && depth === 0) { part = 'done'; continue; }
      if (/^END\s+IF/.test(lu)) depth--;
      elseLines.push(line);
    }
  }
  const evalCond = _subVars(cond.trim(), subs, locals);
  const ev = _evalCond(evalCond);
  if (ev === true)  return _runBody(thenLines.join('\n'), subs);
  if (ev === false) return elseLines.length ? _runBody(elseLines.join('\n'), subs) : [];
  // Can't evaluate — run both branches with labels
  return [
    `-- Condition '${evalCond}' could not be pre-evaluated — showing both branches:`,
    ..._runBody(thenLines.join('\n'), subs),
    ...(elseLines.length ? ['-- [ELSE branch]:', ..._runBody(elseLines.join('\n'), subs)] : [])
  ];
}

function _evalCond(cond) {
  const m = cond.trim().match(/^(.+?)\s*(=|<>|!=|>=|<=|>|<)\s*(.+)$/);
  if (!m) return null;
  const strip = s => s.trim().replace(/^['"]|['"]$/g, '');
  const l = strip(m[1]), r = strip(m[3]), op = m[2];
  const lv = isNaN(l) ? l : +l, rv = isNaN(r) ? r : +r;
  return op==='='?lv==rv : op==='<>'||op==='!='?lv!=rv : op==='>'?lv>rv : op==='<'?lv<rv : op==='>='?lv>=rv : lv<=rv;
}

function _subVars(sql, subs, locals) {
  let s = sql;
  for (const [k, v] of Object.entries({ ...locals, ...subs })) {
    if (v == null) continue;
    s = s.replace(new RegExp(`\\b${k}\\b`, 'gi'), v);
  }
  return s;
}

// Convert a CREATE TRIGGER block to SQLite syntax
function _convertTrigger(block) {
  const lines = block.split('\n');
  let headerLines = [], bodyLines = [], foundFER = false, inBody = false, bodyDepth = 0, done = false;
  for (const line of lines) {
    if (done) continue;
    const tr = line.trim(), up = tr.toUpperCase();
    const compound = /^END\s+(?:IF|WHILE|LOOP|CASE|REPEAT|FOR)\b/.test(up);
    if (!foundFER) {
      headerLines.push(line);
      if (/\bFOR\s+EACH\s+ROW\b/i.test(tr)) foundFER = true;
    } else if (!inBody) {
      if (/^BEGIN\b/i.test(tr)) { inBody = true; bodyDepth = 1; }
    } else {
      if (/^BEGIN\b/.test(up)) bodyDepth++;
      else if (/^END\b/.test(up) && !compound) { bodyDepth--; if (bodyDepth === 0) { done = true; continue; } }
      bodyLines.push(line);
    }
  }
  let header = headerLines.join('\n').trim();
  const bodyRaw = bodyLines.join('\n').trim();
  header = header.replace(/^CREATE\s+TRIGGER\s+(IF\s+NOT\s+EXISTS\s+)?/i, 'CREATE TRIGGER IF NOT EXISTS ');
  const { when, stmts } = _convertTriggerBody(bodyRaw);
  if (when) header += `\nWHEN (${when})`;
  const body = stmts.map(s => `  ${s.replace(/;$/, '')};`).join('\n');
  return `${header}\nBEGIN\n${body}\nEND`;
}

// Convert trigger body lines → { when: string|null, stmts: string[] }
function _convertTriggerBody(body, inheritedExprs = {}) {
  const lines = body.split('\n').map(l => l.trim()).filter(Boolean);
  const stmts = [], localExprs = { ...inheritedExprs };
  let when = null, i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line || /^--/.test(line)) { i++; continue; }
    // DECLARE — skip
    if (/^DECLARE\s+/i.test(line)) { i++; continue; }
    // SET local = expr
    if (/^SET\s+(?!@)(\w+)\s*=/i.test(line)) {
      const sm = line.match(/^SET\s+(\w+)\s*=\s*([\s\S]+?);?\s*$/i);
      if (sm) localExprs[sm[1].toUpperCase()] = sm[2].trim();
      i++; continue;
    }
    // SELECT expr INTO var FROM ... (single-line only — multi-line handled below)
    const si = line.match(/^(SELECT\s+.+?)\s+INTO\s+(\w+)\s+(FROM[\s\S]+?);?\s*$/i);
    if (si) { localExprs[si[2].toUpperCase()] = `(${si[1]} ${si[3]})`; i++; continue; }
    // CALL sp_get_SCfinalmarks(sid, cid, outVar) → inline expression
    const sci = line.match(/^CALL\s+sp_get_SCfinalmarks\s*\(\s*([^,]+),\s*([^,]+),\s*(\w+)\s*\)/i);
    if (sci) {
      localExprs[sci[3].trim().toUpperCase()] =
        `(SELECT ROUND(SUM(p.mark*a.weight),2) FROM performance p JOIN assessment a ON p.aid=a.aid WHERE p.sid=${sci[1].trim()} AND p.cid=${sci[2].trim()})`;
      i++; continue;
    }
    // Generic CALL inside trigger — can't execute, skip
    if (/^CALL\s+/i.test(line)) { stmts.push('-- CALL inside trigger (MySQL-only, skipped)'); i++; continue; }
    // IF block
    if (/^IF\s+/i.test(line)) {
      let depth = 1, j = i + 1, ifLines = [line];
      while (j < lines.length && depth > 0) {
        const lu = lines[j].toUpperCase();
        if (/^IF\s+/.test(lu)) depth++;
        if (/^END\s+IF/.test(lu)) depth--;
        ifLines.push(lines[j]); j++;
      }
      const r = _convertTriggerIf(ifLines, localExprs);
      if (r.when) when = r.when;
      stmts.push(...r.stmts);
      i = j; continue;
    }
    // Regular statement — collect multi-line, then check for SELECT INTO pattern
    let stmt = line;
    while (!stmt.trimEnd().endsWith(';') && i + 1 < lines.length) { i++; stmt += ' ' + lines[i]; }
    stmt = stmt.replace(/;$/, '').trim();
    // Multi-line SELECT ... INTO var FROM ... — register local var and strip INTO clause
    const si2 = stmt.match(/^(SELECT\s+.+?)\s+INTO\s+(\w+)\s+(FROM[\s\S]+)$/i);
    if (si2) {
      localExprs[si2[2].toUpperCase()] = `(${si2[1]} ${si2[3]})`;
      stmt = si2[1] + ' ' + si2[3];
    }
    // Substitute local var expressions into statement
    for (const [k, expr] of Object.entries(localExprs))
      stmt = stmt.replace(new RegExp(`\\b${k}\\b`, 'gi'), expr);
    stmt = _convertStmt(stmt);
    if (stmt.trim()) stmts.push(stmt.trim());
    i++;
  }
  return { when, stmts };
}

// Convert a trigger IF block to SQLite WHEN or RAISE pattern
function _convertTriggerIf(ifLines, localExprs) {
  let cond = '', thenBody = '', elseBody = '', part = 'start', depth = 0;
  for (const line of ifLines) {
    const lu = line.toUpperCase().trim();
    if (part === 'start') {
      const tm = line.match(/^IF\s+([\s\S]+?)\s+THEN\s*$/i);
      if (tm) { cond = tm[1].trim(); part = 'then'; continue; }
      if (/\bTHEN\s*$/.test(line)) { cond += ' ' + line.replace(/\bTHEN\s*$/i, ''); part = 'then'; continue; }
      cond += ' ' + line;
    } else if (part === 'then') {
      if (/^IF\s+/.test(lu)) depth++;
      if (/^END\s+IF/.test(lu) && depth === 0) { part = 'done'; continue; }
      if (/^END\s+IF/.test(lu)) depth--;
      if (/^ELSE\s*$/.test(lu) && depth === 0) { part = 'else'; continue; }
      thenBody += line + '\n';
    } else if (part === 'else') {
      if (/^IF\s+/.test(lu)) depth++;
      if (/^END\s+IF/.test(lu) && depth === 0) { part = 'done'; continue; }
      if (/^END\s+IF/.test(lu)) depth--;
      elseBody += line + '\n';
    }
  }
  cond = cond.trim();
  // Substitute local var expressions into condition
  for (const [k, expr] of Object.entries(localExprs))
    cond = cond.replace(new RegExp(`\\b${k}\\b`, 'gi'), `(${expr})`);
  // SIGNAL in THEN → SELECT RAISE(ABORT, ...) WHERE condition
  const sig = thenBody.match(/SIGNAL\s+SQLSTATE\s+['"][^'"]+['"]\s+SET\s+(?:message_text|MESSAGE_TEXT)\s*=\s*['"]([\s\S]+?)['"]/i);
  if (sig) return { when: null, stmts: [`SELECT RAISE(ABORT, '${sig[1]}') WHERE ${cond}`] };
  // Process then-body through the full trigger body pipeline (handles CALL inlining, etc.)
  const { stmts: thenStmts } = _convertTriggerBody(thenBody.trim(), localExprs);
  // IF OLD.col <> NEW.col THEN ... → WHEN clause on trigger
  if (/\b(OLD|NEW)\.\w+/i.test(cond)) return { when: cond, stmts: thenStmts };
  return { when: null, stmts: thenStmts };
}

// Basic MySQL → SQLite statement-level conversions
function _convertStmt(s) {
  if (!s || /^\s*--/.test(s)) return s;
  // SQLite doesn't support IF NOT EXISTS on ADD COLUMN — strip it
  s = s.replace(/\bADD\s+COLUMN\s+IF\s+NOT\s+EXISTS\b/gi, 'ADD COLUMN');
  // MySQL IF(cond, a, b) → SQLite IIF(cond, a, b)
  // Must NOT match "IF NOT EXISTS", "IF EXISTS", ELSEIF — handled by negative lookbehind/lookahead
  s = s.replace(/\bIF\s*(?!\s*NOT\s+EXISTS|\s+EXISTS|\s*NULL|\s*THEN|\s*ELSE)(?=\()/gi, 'IIF');
  s = s.replace(/\bYEAR\s*\(\s*CURDATE\s*\(\s*\)\s*\)/gi, "CAST(strftime('%Y','now') AS INTEGER)");
  s = s.replace(/\bYEAR\s*\(\s*([^)]+?)\s*\)/gi, (_, e) => `CAST(strftime('%Y',${e}) AS INTEGER)`);
  s = s.replace(/\bMONTH\s*\(\s*CURDATE\s*\(\s*\)\s*\)/gi, "CAST(strftime('%m','now') AS INTEGER)");
  s = s.replace(/\bMONTH\s*\(\s*([^)]+?)\s*\)/gi, (_, e) => `CAST(strftime('%m',${e}) AS INTEGER)`);
  s = s.replace(/\bEXTRACT\s*\(\s*YEAR\s+FROM\s+([^)]+?)\s*\)/gi, (_, e) => `CAST(strftime('%Y',${e.trim()}) AS INTEGER)`);
  s = s.replace(/\bEXTRACT\s*\(\s*MONTH\s+FROM\s+([^)]+?)\s*\)/gi, (_, e) => `CAST(strftime('%m',${e.trim()}) AS INTEGER)`);
  s = s.replace(/\bCURDATE\s*\(\s*\)/gi, "date('now')");
  s = s.replace(/\bNOW\s*\(\s*\)/gi, "datetime('now')");
  s = s.replace(/SIGNAL\s+SQLSTATE\s+['"][^'"]+['"]\s+SET\s+(?:message_text|MESSAGE_TEXT)\s*=\s*['"]([\s\S]+?)['"]/gi,
    (_, msg) => `SELECT RAISE(ABORT, '${msg}')`);
  if (/^\s*DECLARE\s+\w+\s+/i.test(s)) return '';
  if (/^\s*SET\s+@\w+/i.test(s)) return '';
  s = s.replace(/\bINTO\s+@?\w+(?:\s*,\s*@?\w+)*\s+(?=FROM\b)/gi, '');
  s = s.replace(/\bOFFSET\s+(\d+)\s*-\s*(\d+)\b/gi, (_, a, b) => `OFFSET ${+a - +b}`);
  s = s.replace(/\bEND\$\$/gi, 'END');
  return s;
}
