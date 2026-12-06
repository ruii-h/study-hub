// Slide-coverage audit: content that was on the slides but missing from the notes. Re-runnable.
import { code, ul, c, start } from './ex-lib.mjs';
const { add, done } = start('gaps');

add('w10g',
  `<h3>Negating a matcher with <code>.not</code></h3>` +
  `<p>Put <code>.not</code> between <code>expect()</code> and any matcher to assert the opposite. Use it to check that something did <strong>not</strong> happen.</p>` +
  code(`
expect(add(2, 2)).not.toBe(5)
expect('SMU').not.toHaveLength(5)
expect(['IS216']).not.toContain('IS113')
expect(makeStudent('Alice', 101)).not.toEqual({ name: 'Bob', id: 2 })
expect(isValidUsername('jacky')).not.toBeFalsy()`) +
  ul([
    `Every matcher can be flipped this way: ${c('.not.toBe')}, ${c('.not.toEqual')}, ${c('.not.toContain')}, ${c('.not.toHaveLength')}, ${c('.not.toBeFalsy')}.`,
    `${c('expect(x).not.toBeFalsy()')} passes for any truthy value, so it is weaker than ${c('toBe(true)')}.`,
  ]));
done();
