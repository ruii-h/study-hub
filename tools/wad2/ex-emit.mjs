// Emit arguments are matched by POSITION, never by name. Added to n60 (Components) and f9 (patterns). Re-runnable.
// Run after finals-patterns.mjs (it rebuilds f9).
import { code, ul, tbl, co, c, start } from './ex-lib.mjs';
const { add, done } = start('emit');

const body =
  `<h3>Emit arguments are matched by POSITION, not by name</h3>` +
  co('warning', 'The <strong>first</strong> argument of <code>emit</code> is only the event name. <strong>Everything after it</strong> is the payload, and it fills the parent function\'s parameters <strong>in order</strong>. The names do not have to match.') +
  code(`
// CHILD
emit('settings-changed', { theme: theme.value, fontSize: fontSize.value })
//    ^ event name       ^ payload 1

<!-- PARENT: no brackets, so Vue passes the payload in for you -->
<Settings @settings-changed="applySettings" />

// parameter 1 receives payload 1; "newSettings" could be called x or s
function applySettings(newSettings) { theme.value = newSettings.theme }`) +
  `<p><strong>Two payloads map in order:</strong></p>` +
  code(`
emit('settings-changed', theme.value, fontSize.value)
//                       payload 1    payload 2

function applySettings(newTheme, newSize) { }
//                     gets 1    gets 2`) +
  tbl(['The event name', 'The payload'], [
    ['picks <strong>which</strong> parent handler runs', 'is what the handler <strong>receives</strong>'],
    ['is never passed to the function', 'is passed in the order the child wrote it'],
  ]) +
  `<p><strong>Writing the handler inline:</strong> ${c('$event')} means the first payload. All three lines below do the same thing.</p>` +
  code(`
@settings-changed="applySettings"
@settings-changed="applySettings($event)"
@settings-changed="(s) => applySettings(s)"`) +
  ul([
    `One handler can serve several buttons: if load, save and reset all emit ${c('settings-changed')} with the same kind of object, one ${c('applySettings')} handles all of them.`,
    `${c("defineEmits(['settings-changed'])")} only declares that the event exists. It says <strong>nothing about the payload</strong>, so nothing checks that what the child sends is what the parent expects. Check it in the handler if it matters.`,
    `Optional: the object form with a validator makes Vue <strong>warn</strong> about a bad payload.`,
  ]) +
  code(`
defineEmits({
  'settings-changed': (s) => typeof s.theme === 'string'
})`);

add('n60', body, '// parent data, starts at 1');
add('f9', body, 'Props down, events up');
done();
