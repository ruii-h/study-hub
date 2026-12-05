// Which schema the course is showing. Chosen with the switch above the tabs; changing it reloads the page.
import * as adsphere from './content.js';
import * as uni from './uni.js';

export const SCHEMAS = [{ key: 'adsphere', name: 'AdSphere', data: adsphere }, { key: 'uni', name: 'University', data: uni }];
const saved = typeof localStorage === 'undefined' ? null : localStorage.getItem('dbm_schema');
export const ACTIVE = SCHEMAS.find((s) => s.key === saved) ?? SCHEMAS[0];
export function chooseSchema(key) { localStorage.setItem('dbm_schema', key); }
