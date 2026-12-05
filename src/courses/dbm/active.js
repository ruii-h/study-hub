// What the course is showing: SQL on one of two schemas, or the Non-SQL theory. Chosen with the switch in the top bar; changing it rebuilds the course in place.
import * as adsphere from './content.js';
import * as uni from './uni.js';
import { FOUNDATION_GROUPS, FOUNDATION_ICONS, FOUNDATION_THEORY } from './foundations.js';
import { NONSQL_EXERCISES } from './nonsql-ex.js';

// no tables, so no SQL tabs: theory and the written exercises
const nonSql = { THEORY: FOUNDATION_THEORY, THEORY_GROUPS: FOUNDATION_GROUPS, THEORY_ICONS: FOUNDATION_ICONS, TUTS: NONSQL_EXERCISES };

export const SCHEMAS = [{ key: 'adsphere', name: 'AdSphere', data: adsphere }, { key: 'uni', name: 'University', data: uni }, { key: 'theory', name: 'Non-SQL', data: nonSql }];
const saved = typeof localStorage === 'undefined' ? null : localStorage.getItem('dbm_schema');
export let ACTIVE = SCHEMAS.find((s) => s.key === saved) ?? SCHEMAS[0];
const subs = new Set();
/** Called after the schema changes, in the order subscribed: modules rebuild their data first, the screen last. */
export function onSchema(f) { subs.add(f); return () => { subs.delete(f); }; }
export function chooseSchema(key) {
  localStorage.setItem('dbm_schema', key);
  ACTIVE = SCHEMAS.find((s) => s.key === key) ?? SCHEMAS[0];
  subs.forEach((f) => f());
}
