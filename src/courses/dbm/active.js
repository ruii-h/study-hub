// Which schema the course is showing. Chosen with the switch above the tabs; changing it rebuilds the course in place.
import * as adsphere from './content.js';
import * as uni from './uni.js';

export const SCHEMAS = [{ key: 'adsphere', name: 'AdSphere', short: 'Ad', data: adsphere }, { key: 'uni', name: 'University', short: 'Uni', data: uni }];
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
