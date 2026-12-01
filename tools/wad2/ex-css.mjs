import { start, code, ul, tbl, co, c } from './ex-lib.mjs';
const { add, done } = start('css');

add('n18', `<h4>Worked example: which elements does each selector hit?</h4>` + code(`
<div class="card">
  <h2>Title</h2>
  <p>Intro</p>
  <div class="inner"><p>Deep paragraph</p></div>
</div>
<p id="note" class="small">Outside</p>

/* CSS */
p            { color: blue }          /* 1 */
.small       { font-size: 12px }      /* 2 */
#note        { font-weight: bold }    /* 3 */
.card p      { margin: 0 }            /* 4 */
.card > p    { color: red }           /* 5 */
h2, .small   { text-transform: uppercase }  /* 6 */
p.small      { letter-spacing: 1px }  /* 7 */`) +
  `<p>Read each rule as "which elements does this match?":</p>` +
  ul([
    `${c('p')} (1): all three ${c('<p>')} tags: Intro, Deep paragraph and Outside.`,
    `${c('.small')} (2): only the element with ${c('class="small"')}, the Outside paragraph.`,
    `${c('#note')} (3): the one element with ${c('id="note"')}. Same element as rule 2, so it gets both rules.`,
    `${c('.card p')} (4), descendant (a space): Intro <strong>and</strong> Deep paragraph, because both are somewhere inside ${c('.card')}.`,
    `${c('.card > p')} (5), child (${c('>')}): only Intro. Deep paragraph is inside ${c('.inner')}, so it is not a direct child of ${c('.card')}.`,
    `${c('h2, .small')} (6), a comma means "this OR that": the heading and the Outside paragraph.`,
    `${c('p.small')} (7), no space means "a ${c('<p>')} that also has class small": the Outside paragraph only.`,
  ]) + co('tip', 'Space = inside (any depth). <code>&gt;</code> = directly inside. No space = same element. Comma = or.'));

add('n19', `<h4>Worked example: three rules, one winner</h4>` + code(`
<p id="msg" class="alert">Hello</p>

p        { color: black }    /* A: element    (0,0,1) */
.alert   { color: orange }   /* B: class      (0,1,0) */
#msg     { color: green }    /* C: id         (1,0,0) */
.alert   { color: purple }   /* D: class, written later (0,1,0) */`) +
  `<p>What colour is "Hello"?</p>` +
  ol2([
    `All four rules match the same element and all set ${c('color')}, so the browser must pick one.`,
    `Compare specificity: A is (0,0,1), B and D are (0,1,0), C is (1,0,0). The ID rule C is the highest, so the text is <strong>green</strong>.`,
    `If C were deleted, B and D tie at (0,1,0). A tie goes to the rule written <strong>later</strong>, so D wins and the text is <strong>purple</strong>.`,
    `If C had ${c('color: green !important')} it would win no matter what. Avoid ${c('!important')}; change the order or the selector instead.`,
  ]));
function ol2(a) { return `<ol>${a.map((x) => `<li>${x}</li>`).join('')}</ol>`; }

add('n22', `<h4>Worked example: styling a heading and a paragraph</h4>` + code(`
h1 {
  font-family: 'Georgia', serif;   /* first font the computer has; serif is the fallback */
  font-size: 32px;
  font-weight: bold;
  text-align: center;
  text-transform: uppercase;
  color: darkslateblue;
}
p {
  font-size: 16px;
  text-indent: 24px;               /* indents only the first line */
  text-decoration: underline;
}`) + ul([
    `${c('font-family')} is a list: the browser tries each name in order and uses the first one installed. End with a generic family like ${c('serif')}.`,
    `${c('text-align')} moves the text inside the box; it does not move the box itself.`,
    `${c('text-transform: uppercase')} only changes how the text looks. The real text in the HTML is unchanged.`,
  ]));

add('n23', `<h4>Worked example: block, inline and none</h4>` + code(`
<span class="a">One</span>
<span class="b">Two</span>
<div class="c">Three</div>

.a { display: block;  width: 200px; background: gold }   /* own line, width obeyed */
.b { display: inline; width: 200px; background: pink }   /* width IGNORED, sits in the line */
.c { display: none }                                     /* removed: takes no space */`) + ul([
    `${c('.a')} is a ${c('<span>')} (normally inline) forced to ${c('block')}: it drops to its own line and obeys ${c('width: 200px')}.`,
    `${c('.b')} stays inline, so the ${c('width')} has no effect and the pink box is only as wide as the word.`,
    `${c('.c')} with ${c('display: none')} is not drawn and leaves no gap. ${c('visibility: hidden')} would hide it but keep the empty space.`,
  ]));

add('n31', `<h4>Worked example: Grid for the page, Flex inside it</h4>` + code(`
<div class="page">
  <header class="bar"><span>Logo</span><nav>Home About</nav></header>
  <main>Content</main>
  <aside>Sidebar</aside>
</div>

.page { display: grid; grid-template-columns: 3fr 1fr; gap: 16px }   /* two columns */
.bar  { grid-column: 1 / 3;                                          /* header spans both */
        display: flex; justify-content: space-between; align-items: center }  /* row of items */`) + ul([
    `${c('.page')} is a <strong>Grid</strong>: it decides the two columns (main is three times as wide as the sidebar).`,
    `${c('grid-column: 1 / 3')} makes the header stretch from column line 1 to line 3, the full width.`,
    `${c('.bar')} is also a <strong>Flex</strong> container: inside the header, Logo goes left and the nav goes right in one row.`,
  ]));

add('n34', `<h4>Worked example: pseudo-classes and pseudo-elements</h4>` + code(`
<table>
  <tr><td>A</td></tr>
  <tr><td>B</td></tr>
  <tr><td>C</td></tr>
</table>
<a class="buy" href="#">Buy</a>

tr:nth-child(even) { background: #eee }        /* row B only (2nd, 4th, 6th ...) */
tr:last-child td   { border-bottom: none }     /* the last row only */
tr:hover           { background: yellow }      /* while the mouse is over a row */
.buy::after        { content: " →" }           /* adds an arrow after the text */
input:checked + label { font-weight: bold }    /* label after a ticked box */`) + ul([
    `<strong>Pseudo-class</strong> (one colon): picks an existing element by its <em>state or position</em>: even row, last row, hovered row.`,
    `<strong>Pseudo-element</strong> (two colons): styles a <em>part</em> or inserts content. ${c('::after')} needs ${c('content')}, even if it is empty (${c('content: ""')}).`,
    `${c('nth-child(even)')} counts every child of the same parent, so ${c('odd')} would pick A and C.`,
  ]));

add('n35', `<h4>Worked example: margin collapse, rem and hiding</h4>` + code(`
.a { margin-bottom: 30px }
.b { margin-top: 20px }          /* gap between .a and .b is 30px, NOT 50px */

html { font-size: 16px }
h2   { font-size: 2rem }         /* 2 x 16px = 32px, from the root */
p    { max-width: 65ch }         /* about 65 characters wide: readable lines */

.gone   { display: none }        /* no space left behind */
.hidden { visibility: hidden }   /* invisible, but the space stays */`) + ul([
    `Vertical margins of neighbouring blocks <strong>collapse</strong> to the bigger one, so the gap is 30px.`,
    `${c('rem')} always measures from the root ${c('html')} font size, so changing that one value rescales everything.`,
    `Use ${c('display: none')} to remove an element and ${c('visibility: hidden')} to keep its place.`,
  ]));

// explanations for code that had none
add('n21', ul([
  `<strong>Named</strong>, <strong>hex</strong> and <strong>rgb</strong> all set the same kind of value: a colour. Pick whichever you remember.`,
  `<strong>rgba</strong> adds a fourth number, alpha: ${c('rgba(13, 90, 140, 0.5)')} is half see-through.`,
  `<strong>radial-gradient</strong> blends the listed colours outwards from the centre. It is an image, so it goes in ${c('background-image')}, not ${c('color')}.`,
]), 'color: red;');
add('n24', ul([
  `${c('background-image: url(...)')} paints the picture, ${c('no-repeat')} stops it tiling, and ${c('background-position: 5px')} places it near the left.`,
  `${c('padding-left: 40px')} pushes the text over so it does not sit on top of the icon. This is the search-box trick from the lab.`,
]), 'background-color: lightblue;');
add('n29', ul([
  `${c('display: flex')} makes ${c('<day>')} a flex container, so its content is laid out on one axis.`,
  `${c('justify-content: center')} centres along the main axis (left to right); ${c('align-items: center')} centres across it (top to bottom). Together: dead centre.`,
]), 'day { display: flex');
add('n30', ul([
  `${c('display: grid')} turns the element into a grid, ${c('gap: 8px')} puts 8px between cells.`,
  `${c('1fr 1fr 1fr 1fr 1fr 1fr 1fr')} is seven equal columns (${c('repeat(7, 1fr)')}), one per day of the week. The items then fill the cells left to right, wrapping into new rows.`,
]), '.calendar-grid {');
add('n26', ul([
  `${c('table-layout: fixed; width: 100%')} makes the columns share the width equally instead of growing with the text.`,
  `${c('white-space: nowrap')} keeps text on one line, ${c('overflow: hidden')} cuts what does not fit, and ${c('text-overflow: ellipsis')} shows "..." at the cut. You need all three.`,
]), 'table { table-layout: fixed');
add('n33', ul([
  `${c('@keyframes fade-in')} defines the animation: from fully see-through (${c('opacity: 0')}) to fully visible.`,
  `${c('animation: fade-in 0.3s ease-out forwards')} plays it on ${c('.modal')} over 0.3 seconds, easing out, and ${c('forwards')} keeps the final state instead of snapping back.`,
]), '@keyframes fade-in');

// Bootstrap
add('n36', `<h4>Worked example: a first Bootstrap page</h4>` + code(`
<div class="container">
  <div class="row">
    <div class="col-md-6"><h1 class="text-center mt-3">Hello</h1></div>
    <div class="col-md-6"><button class="btn btn-primary">Save</button></div>
  </div>
</div>`) + ul([
  `${c('container')} centres the page and gives it a sensible width.`,
  `${c('row')} + ${c('col-md-6')}: two columns side by side from the medium breakpoint (768px) up, stacked on phones.`,
  `${c('text-center')} and ${c('mt-3')} are utilities: centre the text and add top margin, with no CSS written.`,
  `${c('btn btn-primary')}: a ready-made blue button.`,
]));
add('n41', `<h4>Worked example: ARIA on a Bootstrap button</h4>` + code(`
<button class="btn btn-light" aria-label="Close" type="button">
  <i class="bi bi-x"></i>        <!-- icon only: no visible text -->
</button>
<img src="logo.png" alt="Study Hub logo">`) + ul([
  `An icon-only button has no text for a screen reader, so ${c('aria-label="Close"')} gives it a spoken name.`,
  `${c('alt')} on an image does the same job for pictures. Use ${c('alt=""')} when the picture is only decoration.`,
]));
add('n42', `<h4>Worked example: what you change in a template</h4>` + code(`
<!-- template gives you -->
<nav class="navbar navbar-expand-lg bg-body-tertiary"> ... </nav>

<!-- you edit only the content and classes -->
<nav class="navbar navbar-expand-md bg-dark" data-bs-theme="dark"> ... </nav>`) + ul([
  `Keep the template's structure and class names. Change the text, the links, and the few classes the question asks about.`,
  `Here ${c('navbar-expand-lg')} became ${c('navbar-expand-md')} (the menu opens out earlier), and the colour classes changed. Nothing else needed touching.`,
]));
add('n43', `<h4>Worked example: one "fix this layout" question</h4>` + code(`
<!-- Requirement: 1 column on phones, 2 from 768px, 4 from 1200px -->

<!-- before -->
<div class="row row-cols-3">
<!-- after -->
<div class="row row-cols-1 row-cols-md-2 row-cols-xl-4">`) + ul([
  `A class with <strong>no breakpoint</strong> (${c('row-cols-1')}) applies to the smallest screens and up, until a bigger rule replaces it.`,
  `${c('md')} means 768px and up, ${c('xl')} means 1200px and up. Each larger breakpoint overrides the one before it.`,
  `Read the requirement, write the classes smallest to largest, and do not touch custom CSS.`,
]));
add('n44', `<h4>Worked example: change the primary colour</h4>` + code(`
/* style.css, loaded AFTER bootstrap.css */
:root {
  --bs-primary: #14b8a6;          /* the theme colour */
}
.btn-primary {
  --bs-btn-bg: #14b8a6;           /* this one button class */
  --bs-btn-border-color: #14b8a6;
}`) + ul([
  `Bootstrap 5.3 reads its colours from CSS variables, so you override the variable instead of rewriting the whole rule.`,
  `Your file must load <strong>after</strong> Bootstrap, or Bootstrap's own rule wins.`,
]));
add('n45', `<h4>Worked example: Bootstrap classes in a Vue template</h4>` + code(`
<script setup>
import { ref } from 'vue'
const error = ref(true)
</script>

<template>
  <div class="alert" :class="error ? 'alert-danger' : 'alert-success'">
    {{ error ? 'Failed' : 'Saved' }}
  </div>
  <button class="btn btn-primary" @click="error = !error">Toggle</button>
</template>`) + ul([
  `Bootstrap classes are normal class names, so they work straight in ${c('<template>')}.`,
  `${c('class="alert"')} is the fixed part; ${c(':class="..."')} adds ${c('alert-danger')} or ${c('alert-success')} depending on the variable. Vue merges both.`,
  `The button just flips the ref, and Vue updates the class. You do not need Bootstrap's JavaScript for this.`,
]));
done();
