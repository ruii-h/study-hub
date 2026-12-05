// One database for the whole course (Playground, Practice Questions and Browse Data see the same rows), plus the small shared state.
import { useEffect, useState, useSyncExternalStore } from 'react';
import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import { ACTIVE, onSchema } from './active.js';
import { createDb, execute, splitScript } from './engine.js';

let engine: Promise<SqlJsStatic> | null = null;
let SQL: SqlJsStatic | null = null;
let db: Database | null = null;
let version = 0;
const subs = new Set<() => void>();
const emit = () => { version++; subs.forEach((f) => f()); };
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
const make = () => createDb(SQL) as unknown as Database;

/** Re-renders when the data or any shared selection changes. */
export const useStore = () => useSyncExternalStore(subscribe, () => version);

async function load() {
  engine ??= initSqlJs({ locateFile: () => wasmUrl });
  SQL = await engine;
  if (!db) { db = make(); emit(); }
}

export function useDb() {
  useStore();
  const [error, setError] = useState('');
  useEffect(() => { load().catch((e) => { engine = null; setError(String(e?.message ?? e)); }); }, []);
  return { db, error };
}

export function resetDb() { if (!SQL) return; db?.close(); db = make(); emit(); }

export type ResultSet = { columns: string[]; values: (string | number | null)[][] };
export type Outcome = { sets: ResultSet[]; message: string; error: string; empty: boolean };

/** Runs a whole script (`all`) or the single statement given. */
export function run(sql: string, all: boolean): Outcome | null {
  if (!db || !sql.trim()) return null;
  const out: Outcome = { sets: [], message: '', error: '', empty: false };
  let changes = 0, queries = 0;
  try {
    for (const s of all ? (splitScript(sql) as string[]) : [sql]) {
      const r = execute(db, s) as { sets: ResultSet[]; query: boolean };
      out.sets.push(...r.sets);
      if (r.query) queries++; else changes++;
    }
  } catch (e) {
    out.error = (e as Error).message;
  }
  if (!out.error && !out.sets.length) { if (queries) out.empty = true; else out.message = `${changes} statement${changes === 1 ? '' : 's'} executed.`; }
  emit();
  return out;
}

/** Where you are in a question bank (Practice Questions, Exercises). */
export type Bank = { cat: number; q: number; view: boolean; sql: string; sol: boolean; out: Outcome | null };
function bank(): Bank { return { cat: 0, q: 0, view: false, sql: '', sol: false, out: null }; }

const fresh = () => ({
  lesson: -1, play: '', back: 0, panel: true, playOut: null as Outcome | null,
  pq: bank(), ex: bank(),
});
/** What each tab is showing, kept while you move between tabs. */
export const ui = fresh();
export function set(patch: Partial<typeof ui>) { Object.assign(ui, patch); emit(); }

// another schema means another database and a fresh start in every SQL tab (no emit: the screen is rebuilt right after)
onSchema(() => { db?.close(); db = SQL && 'INIT_SQL' in ACTIVE.data ? make() : null; Object.assign(ui, fresh()); version++; });
