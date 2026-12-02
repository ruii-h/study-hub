// n52: when the long v-bind / v-on form is actually needed. Re-runnable.
import { code, ul, tbl, co, c, start } from './ex-lib.mjs';
const { add, done } = start('long');
add('n52',
  `<h3>Write the short form; the long form is for these cases only</h3>` +
  `<p>In your own code always write ${c(':attr')}, ${c('@event')} and ${c('#slot')}. The slides sometimes use ${c('v-bind:')} and ${c('v-on:')}, so you must <strong>recognise</strong> them, but they mean exactly the same. The long word is only needed when there is <strong>no name after the colon</strong>:</p>` +
  code(`
<!-- bind many attributes at once from an object: no shorthand exists -->
<img v-bind="imgAttrs">          <!-- imgAttrs = { src: 'a.png', alt: 'Logo', width: 80 } -->

<!-- listen to many events at once from an object -->
<button v-on="{ click: save, mouseenter: hint }">Save</button>

<!-- default scoped slot on the component tag (# needs a name) -->
<List v-slot="{ item }">{{ item.name }}</List>
<List #default="{ item }">{{ item.name }}</List>   <!-- same thing, short form -->`) +
  tbl(['You want', 'Write', 'Not'], [
    ['bind one attribute', c(':src="url"'), c('v-bind:src="url"')],
    ['listen to one event', c('@click="save"'), c('v-on:click="save"')],
    ['named slot', c('#title'), c('v-slot:title')],
    ['two-way input', c('v-model="x"'), 'no short form exists, and none is needed'],
    ['bind a whole object of attributes', c('v-bind="obj"'), 'long form is the <strong>only</strong> way'],
  ]) +
  co('tip', 'Keep inputs minimal too: with <code>v-model</code> you rarely need <code>id</code>, <code>name</code> or <code>placeholder</code> in an exam answer. Add them only if the question asks.'),
  'switches the attribute on');
done();
