// Rewrites the localStorage topic (n63) so the draft-note example is explained step by step. Re-runnable (it replaces the whole topic).
import fs from 'fs';
const F = 'tools/wad2/data-before-q.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const t = D.THEORY.find((x) => x.id === 'n63');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const code = (s) => `<pre class="code"><code>${esc(s)}</code></pre>`;
const C = (s) => `<code>${s}</code>`;
const ul = (a) => '<ul>' + a.map((x) => '<li>' + x + '</li>').join('') + '</ul>';
t.html = [
`<p>For data that must <strong>survive a refresh or restart</strong> (draft notes, dark mode, language) ${C('[Wk6 slides "Persisting Data with Local Storage"]')}. The browser keeps a small key/value store for each origin (protocol + domain + port). Do not store passwords or API keys in it.</p>`,
`<h4>Two separate places that do not know about each other</h4>`,
`<p>A ${C('ref')} such as ${C('note')} lives in the <strong>page's memory</strong>: refresh the page and it is gone. ${C('localStorage')} lives in the <strong>browser</strong>: it is still there after a refresh. Vue does <strong>not</strong> connect them, so your code must copy the data across in both directions.</p>`,
`<table><thead><tr><th>Direction</th><th>When</th><th>Code</th></tr></thead><tbody>` +
`<tr><td>Browser to ref (<strong>load</strong>)</td><td>once, when the component appears</td><td>${C('note.value = localStorage.getItem(KEY)')}</td></tr>` +
`<tr><td>Ref to browser (<strong>save</strong>)</td><td>every time the user changes the text</td><td>${C('localStorage.setItem(KEY, note.value)')}</td></tr>` +
`<tr><td>Delete both</td><td>user clicks Clear</td><td>${C('note.value = ""')} and ${C('localStorage.removeItem(KEY)')}</td></tr></tbody></table>`,
`<h4>The three calls you need</h4>`,
code(`localStorage.setItem(key, value)          // stores a STRING under that key
localStorage.getItem(key)                 // returns the string, or null if the key was never saved
localStorage.removeItem(key)              // deletes that key

// objects and arrays: turn into a string first, turn back after reading
localStorage.setItem(key, JSON.stringify({ theme: 'dark', fontSize: 16 }))
const settings = JSON.parse(localStorage.getItem(key))`),
`<h4>The draft note, line by line</h4>`,
code(`<script setup>
import { ref, onMounted } from "vue"
const STORAGE_KEY = "draft_note"      // the name of the drawer in localStorage
const note = ref("")                  // the text in memory, starts empty

onMounted(() => {                     // runs once, when the page first appears
  const saved = localStorage.getItem(STORAGE_KEY)   // 1. look in the browser's storage
  if (saved !== null) note.value = saved            // 2. only if something was saved, copy it into the ref
})

function saveDraft() { localStorage.setItem(STORAGE_KEY, note.value) }   // ref -> browser
function clearDraft() { note.value = ""; localStorage.removeItem(STORAGE_KEY) }   // empty both
</script>
<template><textarea v-model="note" @input="saveDraft"></textarea><button @click="clearDraft">Clear Draft</button></template>`),
`<p>${C('[wk6 Example7View.vue]')}. Why it is written this way:</p>`,
ul([
  '<strong>Why ' + C('getItem') + ' and not just ' + C('note.value') + '?</strong> After a refresh ' + C('note.value') + ' is back to ' + C('""') + ': the old text is no longer in the ref, only in the browser\'s storage. ' + C('getItem') + ' is how you fetch it out of storage.',
  '<strong>Why load before save?</strong> The page starts with an empty ' + C('note') + '. If anything saved that empty value first, ' + C('setItem') + ' would overwrite the real draft with ' + C('""') + ' and it would be lost. So the order is always: <strong>restore from storage, then start saving</strong>.',
  '<strong>Why ' + C('onMounted') + '?</strong> It runs exactly once when the component appears, which is the moment to restore. Loading inside ' + C('saveDraft') + ' or the template would re-read the storage on every keystroke or render.',
  '<strong>Why ' + C('!== null') + '?</strong> ' + C('getItem') + ' returns ' + C('null') + ' when the key was never saved (a first-time visitor). Without the check you would put ' + C('null') + ' into the textarea\'s ref. Checking ' + C('!== null') + ' (not just ' + C('if (saved)') + ') also keeps a saved empty string valid.',
  '<strong>Why ' + C('@input="saveDraft"') + '?</strong> ' + C('v-model') + ' updates ' + C('note') + ' on each keystroke, then ' + C('saveDraft') + ' copies the new value to storage, so the draft survives even if the tab closes suddenly.',
  '<strong>Why clear both?</strong> If you only set ' + C('note.value = ""') + ', the old draft is still in storage and reappears after the next refresh. If you only call ' + C('removeItem') + ', the text stays on screen.']),
`<h4>What each place holds, step by step</h4>`,
code(`// first visit
note.value                                // ""
localStorage.getItem("draft_note")        // null        -> nothing to restore

// user types "Buy milk"
note.value                                // "Buy milk"
localStorage.getItem("draft_note")        // "Buy milk"  (saveDraft ran on each keystroke)

// user refreshes the page
note.value                                // ""          (memory was wiped)
localStorage.getItem("draft_note")        // "Buy milk"  (still in the browser)
// onMounted: saved !== null, so note.value = "Buy milk"  -> the textarea shows it again

// user clicks Clear Draft
note.value                                // ""
localStorage.getItem("draft_note")        // null`),
`<h4>Things that catch beginners</h4>`,
ul([
  'Storage holds <strong>strings only</strong>: ' + C('setItem("n", 5)') + ' comes back as ' + C('"5"') + '. Use ' + C('JSON.stringify') + ' / ' + C('JSON.parse') + ' for objects and arrays, and ' + C('Number(...)') + ' for numbers.',
  C('JSON.parse(null)') + ' gives ' + C('null') + ' but corrupted text throws an error: wrap ' + C('JSON.parse') + ' in ' + C('try/catch') + ' so bad data cannot crash the app ' + C('[State Management PDF, Tips]') + '.',
  'Settings panel pattern: save in ' + C('@change') + ' / ' + C('@input') + ', load in ' + C('onMounted') + ', reset clears both the refs and the storage key, and the child emits the settings to the parent ' + C('[wk6resource SettingPanel.vue, Ex5View.vue]') + '.']),
].join('\n');
fs.writeFileSync(F, JSON.stringify(D));
