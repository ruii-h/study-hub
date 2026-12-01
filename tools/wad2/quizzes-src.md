# IS216 Web Application Development II – Quizzes 1 to 4 (with Answers & Explanations)

**Legend:** ✅ = correct option / correct statement · ❌ = wrong option / wrong statement

---

# QUIZ 1 – CSS + Bootstrap

## Q1
Given the following Bootstrap layout

```html
<div class="container">
  <div class="row">
    <div class="col-sm-4 border"> A </div>
    <div class="col-sm-4 border"> B </div>
    <div class="col-sm-4 border"> C </div>
  </div>
  <div class="row">
    <div class="col-lg-4 border"> D </div>
    <div class="col border"> E </div>
    <div class="col-sm-4 border"> F </div>
  </div>
</div>
```

Select all correct statements.

- ✅ On a device whose screen width is small (sm) breakpoint or larger, columns A, B and C are positioned horizontally.
  ```
  A B C
  ```
  **Right.** `col-sm-4` makes each column 4/12 wide from the `sm` breakpoint upward, so three fit in one row.
- ✅ On a device whose screen width is medium (md) breakpoint, column D is stacked vertically above columns E and F, and columns E and F are positioned horizontally.
  ```
  D
  E F
  ```
  **Right.** `col-lg-4` only applies from `lg` upward. Below `lg`, D has no column width and takes the full row, so it wraps onto its own line. E (`col`, auto-fill) and F (`col-sm-4`, applies at md) share the next line.
- ❌ On a device whose screen width is small (sm) breakpoint or larger, columns A, B and C are stacked vertically.
  ```
  A
  B
  C
  ```
  **Wrong.** They stack only *below* `sm` (extra-small screens). At `sm` and above they sit side by side.
- ❌ On a device whose screen width is medium (medium) breakpoint, columns D, E and F are positioned horizontally.
  ```
  D E F
  ```
  **Wrong.** At `md`, D is still full-width because `col-lg-4` has not kicked in yet, so D is on its own line.
- ❌ On a device whose screen width is large (lg) breakpoint, columns D and E are positioned horizontally, and columns D and E are stacked vertically above column F
  ```
  D E
  F
  ```
  **Wrong.** At `lg`, D is 4/12, F is 4/12 and E (`col`) fills the remaining 4/12, so all three D, E, F are on one row.
- ❌ On a device whose screen width is medium (medium) breakpoint, columns D, E and F are stacked vertically.
  ```
  D
  E
  F
  ```
  **Wrong.** Only D is on its own line at `md`. E and F share the second line.

---

## Q2
Given style.css contains

```css
p {
  color: red;
}
```

Which of the following will display the text 'RED' in red color?

- ❌ ```html
  <stylesheet link="style.css" />
  <p>RED</p>
  ```
  **Wrong.** `<stylesheet>` is not an HTML element.
- ❌ ```html
  <style href="style.css" ></style>
  <p>RED</p>
  ```
  **Wrong.** `<style>` holds inline CSS and has no `href` attribute for external files.
- ❌ ```html
  <style src="style.css" ></style>
  <p>RED</p>
  ```
  **Wrong.** `<style>` does not support `src`. External CSS needs `<link>`.
- ❌ ```html
  <link type="stylesheet" rel="text/css"
  href="style.css" />
  <p>RED</p>
  ```
  **Wrong.** `type` and `rel` values are swapped. `rel` must be `stylesheet` and `type` must be `text/css`.
- ✅ ```html
  <link rel="stylesheet" type="text/css"
  href="style.css" />
  <p>RED</p>
  ```
  **Right.** This is the correct syntax for linking an external stylesheet.

---

## Q3
Which of the following statements about bootstrap is/are correct?

- ✅ Bootstrap requires the use of the HTML5 doctype <!doctype html>.
  **Right.** Bootstrap's styles and responsive behaviour rely on standards mode, which the HTML5 doctype triggers.
- ❌ It is fully responsive because it reacts quickly to user's inputs and clicks.
  **Wrong.** "Responsive" in Bootstrap means the layout adapts to the viewport size, not that it responds quickly to clicks.
- ✅ Bootstrap works across multiple devices.
  **Right.** It is a mobile-first framework meant for phones, tablets and desktops.
- ✅ Scale up/down the elements as the viewport changes.
  **Right.** This is the meaning of responsive design in Bootstrap.

---

## Q4
Given the following HTML, what will be displayed?

```html
<!DOCTYPE html>
<html>
<head>
<style>
.container {
   display: grid;
   grid-template-columns: auto auto;
}
</style>
</head>

<body>
<div class="container">
  <div>A</div>
  <div>B</div>
  <div>C</div>
  <div>D</div>
  <div>E</div>
</div>
</body>
</html>
```

- ❌ ```
  A B C
  D E
  ```
  **Wrong.** That would need three columns.
- ✅ ```
  A    B
  C    D
  E
  ```
  **Right.** Two `auto` columns means two items per row, so 5 items give rows A-B, C-D, E.
- ❌ ```
        A    B
        C    D
          E
  ```
  **Wrong.** Grid items align to the start of their cells, not centred.
- ❌ ```
  A B C D E
  ```
  **Wrong.** That would be a single row.

---

## Q5
The Bootstrap grid system is based on how many columns?

- ❌ 14
- ❌ 16
- ✅ 12
- ❌ 10
- ❌ 6
- ❌ 8

**Explanation:** Bootstrap's grid is a 12-column system, which divides evenly into halves, thirds, quarters and sixths. None of the other numbers is used by the grid.

---

## Q6
Given the following code snippet:

```html
<div class="???">
  Red border with rounded corners, left and right margins 1rem
</div>
```

Select the minimum number of bootstrap classes to make the div-block have red borders all round with rounded corners, and left and right margins of size 1rem.

*(The question shows a red-bordered, rounded box containing the text "Red border with rounded corners, left and right margins 1rem".)*

- ❌ m-3
  **Wrong.** It adds a 1rem margin on all four sides, not just left and right.
- ✅ rounded-3
  **Right.** It gives rounded corners.
- ✅ mx-3
  **Right.** `mx-3` sets left and right margins to `1rem`.
- ✅ border-danger
  **Right.** It sets the border colour to red (Bootstrap's "danger" colour).
- ❌ m-left-right-3
  **Wrong.** Not a Bootstrap class.
- ❌ border-rounded
  **Wrong.** Not a Bootstrap class (rounded corners use `rounded-*`).
- ❌ border-red
  **Wrong.** Not a Bootstrap class (colours use `border-danger`, etc.).
- ✅ border
  **Right.** It adds the border itself. `border-danger` only sets the colour, so both `border` and `border-danger` are needed.

**Answer: `border`, `border-danger`, `rounded-3`, `mx-3`.**

---

## Q7
Select one or more of the following code snippets such that 'TEXT' will be white with black background.

- ❌ ```html
  <style>
  #abc { color: white; background-color: black; }
  </style>
  <p class='abc' >TEXT</p>
  ```
  **Wrong.** `#abc` targets an `id`, but the element uses a `class`.
- ❌ ```html
  <style>
  .abc { color: white; background-color: black; }
  </style>
  <p id='abc' >TEXT</p>
  ```
  **Wrong.** `.abc` targets a class, but the element uses an `id`.
- ✅ ```html
  <style>
  #abc { color: white; background-color: black; }
  </style>
  <p id='abc' >TEXT</p>
  ```
  **Right.** `#abc` matches `id='abc'`.
- ✅ ```html
  <style>
  .abc { color: white; background-color: black; }
  </style>
  <p class='abc' >TEXT</p>
  ```
  **Right.** `.abc` matches `class='abc'`.
- ✅ ```html
  <style>
  .abc { color: white; }
  .def { background-color: black; }
  </style>
  <p class='abc def' >TEXT</p>
  ```
  **Right.** Both classes apply to the element, so it gets white text and a black background.

---

## Q8
Based on the CSS box model, order the following from the outermost (1) to the innermost (4); i.e. 1 contains 2, which contains 3, which contains 4.

| Item | Answer | Why |
|---|---|---|
| Padding | **3** | Space between the border and the content |
| Margin | **1** | Outermost space, outside the border |
| Border | **2** | Wraps the padding and content |
| Content | **4** | Innermost: the text/images |

**Order:** Margin → Border → Padding → Content.

---

## Q9
Which column class is used to create a column of size 3 on a small device?

- ❌ .col-3-small
- ❌ .col-3-sm
- ❌ None of the options
- ❌ .col-small-3
- ✅ .col-sm-3

**Explanation:** Bootstrap's pattern is `.col-{breakpoint}-{size}`, so small breakpoint (`sm`) with size 3 is `.col-sm-3`. The other forms don't follow the pattern.

---

## Q10
Which of the statements on CSS is correct?

- ❌ Structuring page content
  **Wrong.** That is HTML's job.
- ❌ Adding behaviour to the page
  **Wrong.** That is JavaScript's job.
- ❌ All of the options!
  **Wrong.** Only one of the options is true.
- ✅ Styling pages
  **Right.** CSS (Cascading Style Sheets) controls presentation: colours, fonts, layout.

---

## Q11
Which class is used to style a table with white text and black background?

- ❌ .table-black
- ✅ .table-dark
- ❌ .table-night
- ❌ .table-white-on-black

**Explanation:** Bootstrap provides `.table-dark`, which gives a dark background with light text. The other classes don't exist.

---

## Q12
Given the following HTML, what will be displayed?

```html
<!DOCTYPE html>
<html>
<head>
<style>
#main {
  width:300px;
  display: flex;
  flex-direction: row-reverse;
  flex-wrap: wrap;
}
#main div {
  width: 100px;
}
</style>
</head>

<body>
<div id="main">
  <div>A</div>
  <div>B</div>
  <div>C</div>
  <div>D</div>
  <div>E</div>
</div>
</body>
</html>
```

- ❌ ```
  E D C B A
  ```
  **Wrong.** A 300px container holds only three 100px items per line, and `flex-wrap: wrap` pushes the rest to a second line.
- ❌ ```
  A B C
   D E
  ```
  **Wrong.** This is the normal `row` direction (left to right), but `row-reverse` is used.
- ✅ ```
  C  B  A
     E  D
  ```
  **Right.** `row-reverse` starts items from the right, so line 1 reads C B A (right to left) and the wrapped line 2 reads E D, also starting from the right.
- ❌ ```
  A B C D
  E
  ```
  **Wrong.** Only three 100px items fit in 300px, and the direction is reversed.

---

## Q13
Select all the possible CSS that can be filled in the blank to display the following.

*(Image: a 2-column table-like grid. Row 1: "1", "2". Row 2: "3", "4". Row 3: "5", empty cell. Row 1 is short; rows 2 and 3 are taller and equal.)*

```css
.container {
  height:100px;
  display: grid;
  grid-template-columns: auto auto;
  ________________________
}
.container div {
  border: 1px solid black;
}
…
…
<div class="container">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
</div>
```

- ✅ grid-template-rows: 20% auto auto;
  **Right.** 20% of 100px is 20px for row 1. The two `auto` rows share the remaining 80px (about 40px each).
- ✅ grid-template-rows: 20px 1fr 1fr;
  **Right.** Row 1 is 20px and the other two rows split 80px equally (40px each).
- ❌ grid-template-rows: repeat(2, 2px 1fr);
  **Wrong.** This creates four rows (2px, 1fr, 2px, 1fr). Item 5 would fall in the third row (2px), which doesn't match the picture.
- ❌ grid-template-rows: max-content, minmax(min-content, 40px) auto;
  **Wrong.** Track sizes are separated by spaces, not commas, so this is invalid CSS.
- ✅ grid-template-rows: 1fr 2fr 2fr;
  **Right.** 100px split into 5 parts gives 20px, 40px, 40px.

---

## Q14
Match each scenario to the most suitable layout.

1. Flexbox
2. Grid
3. Table

| Scenario | Answer | Why |
|---|---|---|
| Display a list of images inside a card that should be spaced evenly in a single row and wrap on smaller screens. | **1 (Flexbox)** | One-dimensional row with wrapping and even spacing is flexbox's job |
| Design a navigation bar. | **1 (Flexbox)** | Navigation bars are one-dimensional rows of items |
| A responsive photo gallery with equal-sized area for photo images in rows and columns. | **2 (Grid)** | Two-dimensional layout of rows and columns |
| Display product prices for the purpose of pricing comparison. | **3 (Table)** | Tabular data to compare across rows and columns |
| Layout a webpage with header, sidebar and footer. | **2 (Grid)** | Page-level two-dimensional layout areas |

---

## Q15
Select all the appropriate CSS that will combine to produce the following output.

*(Image: a box containing "A B C" placed at the right side, vertically centred.)*

**CSS**
```css
.container {
    height:200px;
    display: flex;
    _______________
}
```

**HTML**
```html
<div class="container">
  <div>A</div>
  <div>B</div>
  <div>C</div>
</div>
```

- ❌ flex-direction: column;
  **Wrong.** It would stack A, B, C vertically.
- ❌ justify-content: center;
  **Wrong.** It would centre the items horizontally rather than push them right.
- ✅ justify-content: flex-end;
  **Right.** On the main (horizontal) axis it moves the items to the right.
- ✅ align-items: center;
  **Right.** On the cross (vertical) axis it centres the items.
- ❌ align-items: flex-end;
  **Wrong.** It would push the items to the bottom, not the vertical centre.

---

## Q16
Given the following code snippet

```html
<style>
  .abc { color: red; }
  #abc { color: blue; }
  p { color: green; }
</style>
<p>
  WE <span id="abc">LOVE</span> <span
class="abc">CSS</span>
</p>
```

Match the colours to the corresponding texts?

1. green
2. blue
3. red

| Text | Answer | Why |
|---|---|---|
| WE | **1 (green)** | Sits directly in `<p>`, so the `p` rule applies |
| LOVE | **2 (blue)** | `#abc` matches its id, and an id selector beats the `p` rule |
| CSS | **3 (red)** | `.abc` matches its class directly, and a rule on the element itself beats the colour inherited from `p` |

---

## Q17
Which class indicates a button with dangerous or potentially negative action?

- ❌ .btn-dark
- ❌ .btn-die
- ❌ .btn-negative
- ❌ .btn-fail
- ✅ .btn-danger

**Explanation:** Bootstrap's contextual button class for dangerous actions is `.btn-danger` (red). The others are either a different style (`.btn-dark`) or not real Bootstrap classes.

---

## Q18 *(2 points)*
Given the following code snippet:

```html
<p style='(a)____ :center; (b)____ :bold;'>BOLD CENTER</p>
```

Fill in the blanks such that the text 'BOLD CENTER' will be bold and justified center?

BOLD CENTER

Do not have any unnecessary space in your answer.

- (a) **text-align**
  Horizontal alignment is set with `text-align`, so `text-align:center` centres the text.
- (b) **font-weight**
  Boldness is set with `font-weight`, so `font-weight:bold` makes the text bold.

---
---

# QUIZ 2 – Vue Basics + JSON + Axios

## Q1
Given the following code snippet in App.vue:

```vue
<script setup>
import { ref } from 'vue'
const name = ref('I love Vue.js')

function getName() {
  return name.value
}
</script>

<template>
  <p>
    <!-- YOUR CODE GOES HERE -->
  </p>
</template>
```

Which of the following code snippets when inserted after "<!-- YOUR CODE GOES HERE -->" at line 13 of App.vue will display "I love Vue.js" without errors?

- ❌ {{app.name}}
  **Wrong.** There is no `app` object in the template scope.
- ✅ {{getName()}}
  **Right.** Functions declared in `<script setup>` can be called inside mustache interpolation, and it returns `'I love Vue.js'`.
- ❌ name
  **Wrong.** Without braces, this is plain text and would print the word "name".
- ✅ {{name}}
  **Right.** Refs are auto-unwrapped in the template, so `{{name}}` shows the value.
- ❌ getName()
  **Wrong.** Without braces, this is plain text.

---

## Q2
Given the following code snippet in App.vue:

```vue
<script setup>
import { ref } from 'vue'
const numbers = ref([1, 2, 3, 4])
</script>

<template>
  <p>
    <span v-for="num in numbers">
      <span v-if='num % 2 == 0'>{{ num }}</span>
    </span>
  </p>
</template>
```

What is displayed when the Vue app is viewed in the browser?

If you think there is an error displayed in the browser or console, type 'ERROR' for your answer.
Otherwise, type the expected output for your answer.

**Answer: `24`**

**Explanation:** `v-for` loops over 1, 2, 3, 4 and `v-if` only renders the inner span when the number is even (`num % 2 == 0`), so only 2 and 4 appear, giving `24`. There is no error.

---

## Q3
Given the following code snippet App.vue

```vue
<script setup>
import { ref } from 'vue'
const counter = ref(0)
function clickMe() {
  counter.value++
}
</script>

<template>
  <p>
    <input type="button" _________="clickMe" value="Click
Me!" />
    {{ counter }}
  </p>
</template>
```

The expected behaviour the Vue app is as follows:
a. When it loads, it displays a button 'Click Me!' and 0.
b. Every time the user clicks the button, the value displayed is incremented by 1.

Fill in the blank at line 13 such that Vue app works as described without errors.

**Answer: `@click`**

**Explanation:** `@click` is shorthand for `v-on:click`, which attaches `clickMe` as the click handler, so each click increments `counter`.

---

## Q4
Given the following code snippet in a App.vue

```vue
<script setup>
import { ref } from 'vue'
const message = ref('I love Vue.js')
</script>

<template>
  <input type="text" __________="message" />
  <p>{{ message }}</p>
</template>
```

When Vue app loads, it displays a text input field with value 'I love Vue.js' and the same text below.
Whenever the user changes the value of the input field, the text below displays the new value of the input field.

Fill in the blank at line 09 with the correct code snippet from the options below such that the Vue app works as described without errors.

- ✅ v-model
  **Right.** It gives two-way binding: the input shows `message` and updates `message` as the user types.
- ❌ v-link:value
  **Wrong.** Not a Vue directive.
- ❌ :value
  **Wrong.** `:value` is one-way (data → input). Typing would not update `message`.
- ❌ v-on:value
  **Wrong.** `v-on` listens to events, and `value` is not an event.
- ❌ v-bind:value
  **Wrong.** Same as `:value`. It is one-way only.

---

## Q5
Given the following code snippet in a App.vue

```vue
<script setup>
import { ref } from 'vue'
const colors = ref(['Red', 'Green', 'Blue'])
</script>

<template>
  <ul>
    <li __________> {{ color }}</li>
  </ul>
</template>
```

The expected output of the Vue app is as follows:

Red
Green
Blue

Select all valid answer(s) for the blank at line 08 from the options below such that the App vue works as described without errors.

- ✅ v-for="color of colors"
  **Right.** Vue lets you use `of` instead of `in`, which is closer to JavaScript's iterator syntax.
- ❌ None of the options
  **Wrong.** At least one option is valid.
- ❌ v-for="colors as color"
  **Wrong.** Not valid Vue syntax.
- ❌ v-for="var i =0; i < colors.length; i++; color = colors[i];"
  **Wrong.** Vue's `v-for` does not accept a classic JavaScript `for` loop.
- ✅ v-for="color in colors"
  **Right.** Standard `v-for` syntax: `item in items`.

**Feedback (from quiz):** "You can also use of as the delimiter instead of in, so that it is closer to JavaScript's syntax for iterators:"

---

## Q6
Given the following code snippet in App.vue

```vue
<script setup>
import { ref } from 'vue'
const obj = ref({boy: 'good'})
</script>

<template>
  <p v-for="(a,b) in obj">
    {{a}}{{b}}
  </p>
</template>
```

What is the expected output of the Vue app when viewed in the browser?

**Answer: `goodboy`**

**Explanation:** When `v-for` iterates an object with `(value, key)`, the first variable is the value and the second is the key. So `a = 'good'` and `b = 'boy'`, and `{{a}}{{b}}` renders `goodboy`.

**Feedback (from quiz):**
v-for with an Object
Use v-for to iterate through the values on the object:
`v-for="value in myObject"`
Use v-for to iterate through the value and key on the object:
`v-for="(value, key) in myObject"`
Use v-for to iterate through the value, key and index on the object:
`v-for="(value, key, index) in myObject"`

---

## Q7
Given the following code snippet in App.vue:

```vue
<script setup>
import { ref } from 'vue'
const count = ref(3)
const colors = ref(['red', 'green'])
</script>

<template>
  <span v-for="n in count"
    :style="{ color : colors[n % colors.length] }"
  >{{n}}</span>
</template>
```

What is the expected output of the App vue when rendered in the browser?

- ✅ Output: 123
  1 and 3 are in green color, 2 is in red color
  **Right.** `v-for="n in count"` loops n = 1, 2, 3 (starting at 1). `colors.length` is 2, so n=1 → `colors[1]` = green, n=2 → `colors[0]` = red, n=3 → `colors[1]` = green.
- ❌ Output: 123
  All numbers are in black color
  **Wrong.** The `:style` binding does apply colours.
- ❌ Output: 123
  1 and 3 are in red color, 2 is in green color
  **Wrong.** The colours are reversed. 1 % 2 = 1 is `colors[1]` (green).
- ❌ Error
  **Wrong.** The code is valid. `v-for` over a number is supported.

---

## Q8
V-model directive is used in ...

- ❌ one-way data binding where the UI part of the application automatically updates, when the data model is changed
  **Wrong.** `v-model` is two-way, not one-way.
- ❌ two-way data binding where the UI part of the application does not update automatically. We need to write some code to make it update every time a data model is changed
  **Wrong.** `v-model` does update the UI automatically.
- ❌ one-way data binding where the UI part of the application does not update automatically. Some code has to be written to update it every time a data model is modified
  **Wrong.** `v-model` is two-way, and the UI updates automatically.
- ✅ two-way data binding where the UI part of the application automatically updates when the data model is changed
  **Right.** Changes in the input update the data, and changes in the data update the input.

---

## Q9
A REST API returns the following:

```json
{
  "name": "Amy",
  "age": 25
}
```

Data is returned using the Axios response object.

Which of the following correctly accesses Amy's age?

- ❌ response.json.age
  **Wrong.** Axios has no `response.json` property (that's a `fetch` pattern).
- ❌ response.age
  **Wrong.** The payload isn't at the top level of the Axios response.
- ❌ response.body.age
  **Wrong.** Axios uses `data`, not `body`.
- ✅ response.data.age
  **Right.** Axios puts the parsed response body in `response.data`.

---

## Q10
Given index.js hosted using Express server:

```js
const express = require('express');
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.json(req.query);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
```

And App.vue

```vue
<script setup>
import { ref } from 'vue'
import axios from 'axios'

const data = ref(null)

async function fetchData() {
  try {
    // YOUR CODE GOES HERE
    data.value = response.data
  } catch (error) {
    console.error('Error fetching data:', error)
  }
}

fetchData()
</script>

<template>
  <p>
    {{ data }}
  </p>
</template>
```

Expected output of App.vue:

```
{"x":"1"}
```

Which of the following code snippets when inserted after "// YOUR CODE GOES HERE" at line 07 of App.vue will generate the above expected output without errors?

- ❌ ```js
  let x = 1;
  const response = await axios.get('http://localhost:3000?' +
  JSON.stringify(x));
  ```
  **Wrong.** This requests `?1`, so `req.query` becomes `{"1":""}`, not `{"x":"1"}`.
- ✅ ```js
  const response = await axios.get('http://localhost:3000?x=1');
  ```
  **Right.** The query string `?x=1` gives `req.query = { x: '1' }`, which `res.json` returns as `{"x":"1"}`.
- ❌ ```js
  const response = await axios.get('http://localhost:3000?{x:1}');
  ```
  **Wrong.** `?{x:1}` is not a valid key=value pair, so the key becomes the string `{x:1}`.
- ✅ ```js
  const response = await axios.get('http://localhost:3000', {params: {x:
  1}});
  ```
  **Right.** Axios turns `params` into `?x=1`, which has the same result as the second option.

---

## Q11
Given index.js hosted using Express server:

```js
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(req.query.title || 'error');
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
```

Given App.vue:

```vue
<script setup>
import { ref } from 'vue'
import axios from 'axios'

const data = ref(null)

async function fetchData() {
  try {
    const response = await axios.get('http://localhost:3000?
title=Earn&Young');
    data.value = response.data
  } catch (error) {
    console.error('Error fetching data:', error)
  }
}

fetchData()
</script>

<template>
  <p>
    {{ data }}
  </p>
</template>
```

What is the expected output of the App Vue when viewed in the browser?

- ❌ Earn&Young
  **Wrong.** The `&` is treated as a parameter separator, so the value is cut off.
- ❌ error
  **Wrong.** `title` is present (value `Earn`), so the fallback `'error'` isn't used.
- ✅ Earn
  **Right.** The query `?title=Earn&Young` is parsed as `title=Earn` plus a separate parameter `Young` (empty value). So `req.query.title` is `Earn`.
- ❌ Young
  **Wrong.** `Young` becomes a separate parameter name, not the value of `title`.

**Feedback (from quiz):**
The title Earn&Young contains special character. You should consider the following alternative solutions instead.
Solution 1:
We should use encodeURIComponent() to encode values of HTTP parameters.
`axios.get('http://localhost:3000?title=' + encodeURIComponent(title))`
Solution 2: Use params
```js
const response = await axios.get('http://localhost:3000', {
  params: {
    title: 'Earn&Young',
  }
});
```

---

## Q12
Given the following code snippet in the Vue app:

```vue
<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

// Stores all the quotes
const quotes = ref([])

const randomQuote = computed(() => {
  // random number between 0 & quotes.length - 1
  const randomValue = Math.floor(Math.random() * quotes.value.length)
  return _____(a)_____
})

onMounted(_____(b)_____ => {
  try {
    const response = await
       axios.get('http://localhost:3000/getQuotes')
    quotes.value = _____(c)_____
  } catch (error) {
    console.error('Error fetching quotes:', error)
  }
})
</script>

<template>
  <h2> Inspiring Quote of the Day </h2>
  <span style="font-size: larger;">
       &ldquo; {{ _____(d)_____ }} &rdquo;
  </span>
</template>
```

The page should look like this when rendered. A random quote of the day will be displayed.

> **Inspiring Quote of the Day**
> " Winning doesn't always mean being first. Winning means you're doing better than you've done before. "

Assuming the quotes are obtained from an Express server, with details as follows:
The server http://../getQuotes returns

```json
{
  "list": [
    "You're off to great places, today is your day. Your mountain is waiting, so get on your way.",
    "You always pass failure on the way to success.",
    "Winning doesn't always mean being first. Winning means you're doing better than you've done before.",
    "It always seems impossible until it is done."
  ]
}
```

Fill in the blanks, to make the page work as shown above. No SPACE please.

- a. **quotes.value[randomValue]**
  `quotes` is a ref, so inside script code you read the array via `.value`, then pick the item at the random index.
- b. **async()**
  The callback uses `await`, so it must be an `async` function: `onMounted(async () => {...})`.
- c. **response.data.list**
  Axios stores the body in `response.data`, and the quotes array sits under the `list` key.
- d. **randomQuote**
  The computed property returns one random quote. In the template, computed refs are auto-unwrapped, so `{{ randomQuote }}` displays it.

---

## Q13
Given the following code snippet

```html
<script>
  var obj = {
    name: "mystery",
    a: 2,
    b: [3,4],
    c: function(b) {
      return this.b[0] + b[0];
    }
  };
  var b = [1,2,3];
  console.log( obj["a"] + obj.b[1] + obj.c( b) );
</script>
```

What is the output displayed on the console?
If you think there is an error, type 'ERROR' for your answer.
No leading or trailing spaces, please.

**Answer: `10`**

**Explanation:**
- `obj["a"]` = 2
- `obj.b[1]` = 4 (second element of `[3,4]`)
- `obj.c(b)`: inside the method, `this` is `obj`, so `this.b[0]` = 3. The argument `b[0]` is the *global* array's first element = 1. That gives 3 + 1 = 4.
- Total: 2 + 4 + 4 = **10**. No error occurs.

---

## Q14
Which of the following snippets is/are valid JSON?

- ✅ ```json
  {
    "code": "IS216",
    "difficulty": null,
    "instructors": [ "Shar", "Yimeng" ]
  }
  ```
  **Valid.** `null` is a legal JSON value, and arrays are fine.
- ✅ ```json
  {
    "id": 21.6,
    "code": "IS216"
  }
  ```
  **Valid.** Decimal numbers are allowed.
- ✅ ```json
  {
    "code": "IS216",
    "instructors": [
      { "name": "Shar", "faculty": true },
      { "name": "Yimeng", "faculty": false }
    ]
  }
  ```
  **Valid.** Nested objects in an array, with booleans.
- ✅ ```json
  {
    "code": "IS216",
    "course coordinator": {
      "name": "Shar",
      "handsome": true
    }
  }
  ```
  **Valid.** Keys are double-quoted strings, and a space inside a key string is allowed.
- ✅ ```json
  [ "Shar", "Yimeng" ]
  ```
  **Valid.** A JSON document can be a top-level array.

**All five snippets are valid JSON.**

---

## Q15
Given the following incomplete code snippet:

```html
<script>
  var json_str = '{"name":"Mary" }';

  // convert JSON string into JavaScript object
  var obj = _______(json_str);
  console.log( obj.name ); // output "Mary"
</script>
```

Fill in the blank at line 05 such that the above code works as described without errors?
No leading or trailing spaces, please.

**Answer: `JSON.parse`**

**Explanation:** `JSON.parse(string)` converts a JSON string into a JavaScript object, so `obj.name` becomes `"Mary"`. (`JSON.stringify` does the opposite.)

---
---

# QUIZ 3 – Vue Essentials + Components + ViTest

## Q1
Given the following code snippet in App.vue

```vue
<script setup>
import { ref, computed } from 'vue'
const data = ref({
  name: "apple",
  color: "red",
})
const message = __________(() => {
  return data.value.name + " is " + data.value.color
})
</script>

<template>
  <p>{{message}}</p>
</template>
```

Fill in the blank at line 07 such that the Vue app renders "apple is red" without errors.

**Answer: `computed`**

**Explanation:** `computed` is imported from `'vue'` and takes a getter function. It returns a reactive value that auto-unwraps in the template, so `{{message}}` renders "apple is red".

---

## Q2
Select all valid statement(s) about computed property in Vue.js.

- ✅ Computed property will re-evaluate when one or more of its reactive dependencies have changed, and the computed property is accessed again by the app.
  **Right.** Computed values are cached and lazily recalculated only when a dependency changes and the value is read again.
- ❌ Computed property can only be used via the moustache notation and not through the Vue directives (e.g. v-bind, v-model, etc).
  **Wrong.** Computed properties can be used anywhere an expression is allowed, including `v-bind`, `v-if`, `v-for`, etc.
- ❌ An error will be thrown if you did not return a value in the function of the computed property.
  **Wrong.** Vue doesn't throw an error. The computed value is just `undefined`.
- ✅ You can always use a method to replace a computed property to achieve the same outcome.
  **Right.** A method gives the same result, but it re-runs on every render and has no caching.

---

## Q3
Given the following code snippet in Vue.app:

```vue
<script setup>
import { ref } from 'vue'
const selected = ref('_____(a)_____')
const fruits = ref([
  { name: 'Apple', value: 'apple' },
  { name: 'Orange', value: 'orange' },
  { name: 'Pear', value: 'pear' }
])
</script>

<template>
  <select v-model="_____(b)_____">
  <option v-for="_____(c)_____"
        v-bind:value="fruit._____(d)_____">
        {{ _____(e)_____ }}
  </option>
  </select>
  <span>Selected: {{ _____(f)_____ }}</span>
</template>
```

Fill in all the blanks such that the Vue app renders these without errors.

When the page loads for the first time,

`[ Apple ⌄ ] Selected:apple`

When the user selects "Orange", the page displays

`[ Orange ⌄ ] Selected:orange`

- (a) **apple**
  The initial value must match the `value` of the first option so "Apple" is preselected and the span shows `apple`.
- (b) **selected**
  `v-model` binds the `<select>` to the `selected` ref.
- (c) **fruit in fruits**
  Loops over the `fruits` array, creating one `<option>` per fruit.
- (d) **value**
  `v-bind:value="fruit.value"` sets each option's value (`apple`, `orange`, `pear`).
- (e) **fruit.name**
  The visible label of each option (Apple, Orange, Pear).
- (f) **selected**
  Displays the currently selected value (updates as `v-model` changes it).

---

## Q4
Given the following code snippet in Vue.app

```vue
<script setup>
import { ref } from 'vue'
const text = ref(null)
const radio = ref(null)
const check1 = ref([])
const select = ref()
const options = ref([1, 2, 3, 4, 5])
const check2 = ref(null)
const check3 = ref([])
</script>

<template>
    Name
    <input v-model="text"><br>
    Gender
    <input type="radio" name="gender" v-model="radio"
value="m">Male
    <input type="radio" name="gender" v-model="radio"
value="f">Female
    <br>
    Desired courses
    <input type="checkbox" name="courses" v-model="check1"
        value="IS212">IS212
    <input type="checkbox" name="courses" v-model="check1"
        value="IS213">IS213
    <input type="checkbox" name="courses" v-model="check1"
        value="IS216">IS216
    <br>
    Year of study
    <select v-model="select">
        <option v-for="option in options" :value="option">
            {{ option }}
        </option>
    </select><br>
    Agree to T&Cs
    <input type="checkbox" name="agree" v-model="check2"
value="agree"><br>
    Send email notifications
    <input type="checkbox" name="agree" v-model="check3"
value="email"><br>
    <hr>
</template>
```

When Vue app is rendered in the browser, it displays:

```
Name [          ]
Gender ○Male ○Female
Desired courses ☐IS212 ☐IS213 ☐IS216
Year of study [ ⌄ ]
Agree to T&Cs ☐
Send email notifications ☐
```

The user
- enters "JohnWick" in the "Name" input field
- chooses "Male" for Gender
- ticks "IS212" for Desired courses
- selects 2 for Year of study
- ticks "Agree to T&Cs", and
- ticks "Send email notifications"

What are the values of the properties of the Vue instance?
Do NOT have space in your answers.

ANSWERS:
- text: **"JohnWick"** – a text input bound to a string.
- radio: **"m"** – a radio group binds to the `value` of the selected button ("Male" → `m`).
- check1: **["IS212"]** – checkboxes bound to an array add each ticked `value` to the array.
- select: **2** – the options use `:value="option"` (a number, not a string), so the selected value is the number `2`.
- check2: **true** – a single checkbox bound to a non-array ref becomes a boolean (the `value` attribute is ignored), so ticking gives `true`.
- check3: **["email"]** – `check3` is initialised as an array, so Vue treats it as a multi-checkbox group and stores the ticked `value`.

---

## Q5
Given the following code snippet in the Vue app and the Song component:

**App.vue**
```vue
<script setup>
import { ref } from 'vue'
import Song from './Song.vue'
const songs = ref([
  { title: 'Uptown Funk', singer: 'Mark Ronson' },
  { title: 'Closer', singer: 'The Chainsmokers' },
  { title: 'Rolling in the deep', singer: 'Adele' }
])
</script>

<template>
  <Song v-for="song in _____(a)_____"
    _____(b)_____="song.title"
    _____(c)_____="song.singer" />
</template>
```

**Song.vue**
```vue
<script setup>
import { ref } from 'vue'
const like = ref(0)
const props = _____(d)_____ (['title', 'singer'])
</script>

<template>
  <div>
    <h2> _____(e)_____ </h2>
    <h3> _____(f)_____ </h3>
    <button @click="like++">Like: {{ like }}</button>
  </div>
</template>
```

Upon rendering the Vue app:

```
Uptown Funk
Mark Ronson
[Like: 0]

Closer
The Chainsmokers
[Like: 0]

Rolling in the Deep
Adele
[Like: 0]
```

After clicking the Like button a few times:

```
Uptown Funk
Mark Ronson
[Like: 2]

Closer
The Chainsmokers
[Like: 1]

Rolling in the Deep
Adele
[Like: 3]
```

Fill in all the blanks such that the Vue app works as shown above. No SPACE please.

- a. **songs** – loop over the `songs` array.
- b. **:title** – `v-bind` shorthand passes `song.title` as the `title` prop (the colon makes it a JavaScript expression, not a literal string).
- c. **:singer** – same idea for the `singer` prop.
- d. **defineProps** – a compiler macro in `<script setup>` that declares the props the component accepts.
- e. **{{title}}** – props are available directly in the template.
- f. **{{singer}}** – likewise for `singer`.

Each Song instance has its own `like` ref, which is why the three counters are independent.

---

## Q6
Given the following code snippet in the Vue app and the Quantity component:

**App.vue**
```vue
<script setup>
import { ref } from 'vue'
import Quantity from './Quantity.vue'
const output = ref('')
const updateOutput = (arg) => {
  output.value = `From ${_____(a)_____} to ${_____(b)_____}`
}
</script>

<template>
  <Quantity _____(c)_____="updateOutput"></Quantity>
  <br>
    {{ output }}
  <br>
</template>
```

**Quantity.vue**
```vue
<script setup>
import { ref } from 'vue'
const emit = _____(d)_____ (['change'])
const value = ref(0)
const modify = function(increment) {
  let oldValue = value.value;
  value.value += increment
  _____(e)_____ ('change', {old: oldValue, new: value.value})
}
</script>

<template>
  {{ value }}
  <button @click="modify(1)">+</button>
  <button @click="modify(-1)">-</button>
</template>
```

1. When the page is rendered for the first time, it looks like this:

   `0 [+] [-]`

2. Click button '+'

   ```
   1 [+] [-]
   From 0 to 1
   ```

3. Next, click button '-'

   ```
   0 [+] [-]
   From 1 to 0
   ```

Fill in the blanks, to make the page work as shown above. No SPACE please.

ANSWERS:
- a. **arg.old** – `arg` is the payload object emitted by the child, `{old, new}`. The old value is `arg.old`.
- b. **arg.new** – the new value from the same payload.
- c. **@change** – the parent listens to the child's `change` event with `v-on` shorthand `@`.
- d. **defineEmits** – declares the events the child can emit.
- e. **emit** – the function returned by `defineEmits`, called as `emit('change', payload)`.

---

## Q7
Given the following code snippet in Counter Vue component and App.vue:

**Counter.vue**
```vue
<script setup>
import { ref } from 'vue'
const props = defineProps(['value'])
const count = ref(3)
</script>

<template>
  <span>
    <button @click="count++">Click</button>
    {{ count }}:<slot></slot>:{{ value }}
  </span>
</template>
```

**App.vue**
```vue
<script setup>
import Counter from '@/components/Counter.vue';

const count = ref(5)
</script>

<template>
  <Counter :value="count+1">
    {{ count }}
  </Counter>
</template>
```

The page is loaded on the browser and the button is clicked once.
What is the text shown after the button? No SPACE please.

**Answer: `4:5:6`**

**Explanation:** The component displays `count:slot:value`.
- `count` (Counter's own ref, initially 3) is incremented once → **4**
- `<slot>` is replaced by App's content `{{ count }}`, which uses *App's* `count` = **5**
- `value` is the prop `count+1` = 5 + 1 = **6**

---

## Q8
Given the following code snippet in the Vue component.

**IncreaseButton.vue**
```vue
<script setup>
import { ref } from 'vue'
const counter = ref(0)
function increment() {
  counter.value++
}
</script>

<template>
  <p>
    <button @click="increment">
      +
    </button>
    {{ counter }}
  </p>
</template>
```

Fill in the blanks in the Vitest script to test the component.

**IncreaseButton.test.js**
```js
import { test, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import IncreaseButton from "@/components/IncreaseButton.vue";

test("IncreaseButton", async () => {
  const wrapper = ______(a)______(IncreaseButton)
  const button = wrapper.______(b)______('button')
  await button.______(c)______('click')
  ______(d)______(wrapper.text()).toContain("1")
});
```

Answers:
- a. **mount** – renders the component in a test environment and returns a wrapper.
- b. **find** – locates the `<button>` inside the wrapper.
- c. **trigger** – simulates the DOM event (`click`). It returns a promise, so it's awaited.
- d. **expect** – the assertion function imported from Vitest. After the click, the text should contain `1`.

---

## Q9
Given the following code, what is the result of the test?

```js
export function add(a, b) {
  return [a, b]
}
```

```js
import { test, expect } from 'vitest';
import { add } from '...';

test("MyTest", () => {
  const result = add(2, 3)
  expect(result).toContain(2)
});
```

- ❌ Fail
- ❌ Runtime error
- ✅ Pass
- ❌ Syntax error

**Explanation:** `add(2, 3)` returns the array `[2, 3]`. `toContain(2)` checks whether an array includes the item `2`, which it does, so the test passes. The code is syntactically valid and `test`/`expect` are imported, so there are no errors.

---

## Q10
Given the following code, fill in the blanks to test the component.

**Greeting.vue**
```vue
<script setup>
defineProps({
  name: String
})
</script>

<template>
  <h1>Hello {{ name }}</h1>
</template>
```

**GreetingTest.js**
```js
import { describe, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Greeting from "@/components/Greeting.vue";

_____(a)_____('Greeting', () => {
  it('receives the correct prop', () => {
    const wrapper = mount(Greeting, {
      props: {
        name: 'John'
      }
    })
    expect(wrapper.props('name')).toBe(______(b)______ )
    expect(wrapper.text()).toContain(______(c)______)
  })
})
```

Answer:
- a. **describe** – groups related tests into a suite. It is imported from `vitest` at the top.
- b. **'John'** – the prop value passed to `mount`, and `toBe` needs the exact string.
- c. **'Hello John'** – the rendered `<h1>` text is "Hello " + the `name` prop.

---

## Q11
Given the following Vue component code, which assertion verifies that the emitted event contains the correct product?

**ProductCart.vue**
```vue
<script setup>
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['purchase']

function buyProduct() {
  emit('purchase', props.product)
}
</script>

<template>
  <div class="product-card">
    <h2>{{ product.name }}</h2>
    <p>Price: ${{ product.price }}</p>
    <button @click="buyProduct">
      Purchase
    </button>
  </div>
</template>
```

- ✅ `expect(wrapper.emitted('purchase')[0]).toEqual([product])`
  **Right.** `wrapper.emitted('purchase')` is an array of emissions. Each is an array of the arguments, so `[0]` is the first emit and should equal `[product]`. This checks the payload.
- ❌ `expect(wrapper.emitted('purchase').toContain(product)`
  **Wrong.** The parentheses are misplaced (syntax error), and the emitted entries are arrays of arguments, so the match would be wrong anyway.
- ❌ `expect(wrapper.emitted('purchase')).toBeTruthy()`
  **Wrong.** It only proves the event fired, not what it contained.
- ❌ `expect(wrapper.emitted().purchase).toHaveLength(1)`
  **Wrong.** It only checks the event was emitted once, not the payload.

---

## Q12
A university develops a web application that automatically assigns students to project groups. The application follows every rule in its requirements specification, but students complain that the resulting groups frequently place all the experienced programmers together, leaving other groups struggling.

Which conclusion is most appropriate?

- ❌ Unit testing has failed because the grouping algorithm contains too many rules.
  **Wrong.** The number of rules isn't a unit-testing failure criterion.
- ❌ Integration testing has failed because students interact with the application through a browser.
  **Wrong.** Using a browser has nothing to do with integration failure.
- ❌ Verification has failed because the application produces unbalanced groups.
  **Wrong.** Verification checks whether the software meets its *specification*, and here it follows every rule.
- ❌ Regression testing has failed because students are dissatisfied with the results.
  **Wrong.** Regression testing checks that changes haven't broken existing features, which isn't the issue here.
- ✅ Validation may have failed because the application does not adequately meet users' needs.
  **Right.** Validation asks "did we build the right thing?". The app meets the spec but not the real needs (balanced groups), so the spec itself may be incomplete.

---

## Q13
Consider the following test code in MyTest.spec.js:

**MyTest.spec.js**
```js
import {it, expect} from 'vitest';

function calculateTotal(price, quantity) {
  return price * quantity;
}

test('calculate total price', () => {
  expect(calculateTotal(10, 3)).toBe(30);
});
```

When executed this way in terminal: pnpm vitest MyTest.spec.js, the following error appears: ReferenceError: test is not defined

How can this error be rectified?

- ❌ On line 2, add import { test } from 'node:test'; to use Node.js's built-in testing function.
  **Wrong.** Mixing Node's test runner with Vitest's `expect` is not correct. `test` should come from Vitest.
- ✅ Replace line 1 with import {test, expect} from 'vitest';
  **Right.** The file imports `it` but calls `test`, which was never imported. Importing `test` from Vitest fixes the ReferenceError.
- ❌ Shift lines 3 and 4 to a separate file called MyTest.js.
  **Wrong.** Moving the function doesn't define `test`.
- ❌ On line 8, replace expect() with assert().
  **Wrong.** `expect` is fine, and `assert` isn't defined. The problem is `test`.
- ❌ Use pnpm vitest run MyTest.spec.js instead of pnpm vitest
  **Wrong.** `run` only changes watch vs. single-run mode, not whether `test` is defined.

---

## Q14
An online bookstore fixes a defect that caused discount codes to be rejected when the order total exceeded $200. The testing team then performs two activities:

Activity 1: Test several orders exceeding $200 to confirm that the defect is fixed.
Activity 2: Test unrelated features, such as gift wrapping and order tracking, to check that the change has not broken other features.

How should the two activities be classified?

- ❌ Activity 1 is integration testing; Activity 2 is validation.
- ❌ Activity 1 is regression testing; Activity 2 is retesting.
  **Wrong.** The labels are swapped.
- ❌ Both activities are retesting because they are performed after a defect is fixed.
  **Wrong.** Only re-running the failed scenario is retesting.
- ❌ Both activities are regression testing because the application has been modified.
  **Wrong.** Only the unrelated-feature check is regression testing.
- ✅ Activity 1 is retesting; Activity 2 is regression testing.
  **Right.** Retesting (confirmation testing) re-runs the failing scenario to confirm the fix. Regression testing checks that the change didn't break other, previously working features.

---

## Q15
A travel booking application allows users to search for flights, select a seat, and pay. A developer wants to test whether the booking service correctly communicates with the payment service and updates the booking status when payment succeeds.

Which testing approach is most appropriate for this objective?

- ✅ Integration testing, because the interaction between services is being tested.
  **Right.** The goal is to verify two services working together (booking ↔ payment).
- ❌ Regression testing, because payment status may have changed during development.
  **Wrong.** Regression testing checks for unintended breakage after changes, which isn't the stated objective.
- ❌ Validation, because the developer needs to determine whether users like the booking process.
  **Wrong.** The objective is technical communication between services, not user satisfaction.
- ❌ Unit testing, because each service should be tested in isolation.
  **Wrong.** Isolation would not test the communication between the services.
- ❌ End-to-end testing, because the complete application must be exercised through its user interface.
  **Wrong.** E2E is broader than needed. The objective is the service-to-service interaction.

---

## Q16
A function calculates the final price of a product after applying a percentage discount.

Which test is the most useful unit test for checking the function's basic correctness?

- ❌ Check that the developer has written comments explaining the discount calculation
  **Wrong.** Comments aren't behaviour.
- ❌ Check that the entire shopping website can complete a purchase.
  **Wrong.** That's an end-to-end test, not a unit test.
- ✅ Check that a product costing $80 with a 25% discount produces a final price of $60.
  **Right.** A unit test gives known input and checks the expected output (80 − 25% = 60).
- ❌ Check that the function is stored in a file named priceCalculator.js.
  **Wrong.** File naming isn't functional correctness.
- ❌ Check that the function uses a variable called discountAmount.
  **Wrong.** Testing internal implementation details is brittle and doesn't verify correctness.

---

## Q17
A developer writes a unit test for a function that checks the number of unread notifications. The function should return true if the number of unread notifications is 1 or more. Which Vitest assertion most directly verifies this requirement?

- ✅ expect(hasUnreadNotifications()).toBeTruthy()
  **Right.** The function returns a boolean (`true` when there are unread notifications), and `toBeTruthy()` directly asserts a true result.
- ❌ expect(hasUnreadNotifications()).toBe(0)
  **Wrong.** The function returns a boolean, not a count, and 0 would mean no notifications.
- ❌ expect(hasUnreadNotifications()).toBeGreaterThan(0)
  **Wrong.** `toBeGreaterThan` is for numbers, but the function returns true/false.
- ❌ expect(hasUnreadNotifications()).toHaveBeenCalled()
  **Wrong.** `toHaveBeenCalled` works on mock functions and checks if they were called. It doesn't check a return value.
- ❌ expect(hasUnreadNotifications()).toBe("0")
  **Wrong.** It compares against the string "0", which has nothing to do with the requirement.

---

## Q18
A developer tests a password-reset form. The current implementation calls a private helper named validateEmailFormat() before submitting a request. Later, the developer replaces this helper with a shared validation library. The form still works correctly, but the test fails because the test expects validateEmailFormat() to have been called.

What is the best way to improve the test?

- ❌ Require the new implementation to use the original helper function.
  **Wrong.** This locks the implementation to the test instead of fixing the test.
- ✅ Test the observable behaviour, such as whether a valid email triggers the reset request and an invalid email is rejected.
  **Right.** Tests should check what the form *does* (outputs and effects), not *how* it does it internally, so refactors don't break them.
- ❌ Add more assertions about the order in which private helper functions are called.
  **Wrong.** This makes the test even more tightly coupled to the implementation.
- ❌ Remove all tests for the password-reset form because its implementation may change.
  **Wrong.** The behaviour still needs testing.
- ❌ Keep the test unchanged because every internal function call should be verified.
  **Wrong.** Verifying every internal call makes tests brittle.

---

## Q19
A team is preparing to launch an online concert-ticketing website. They conduct several performance tests. Match the test to the correct description of the test type.

1. Load testing
2. Stress testing
3. Endurance testing

| Description | Answer | Why |
|---|---|---|
| Simulate the expected number of users accessing the website simultaneously. | **1 (Load testing)** | Checks behaviour under the *expected* load |
| Gradually increase the number of simultaneous users well beyond the expected level to identify the point at which the website becomes unstable. | **2 (Stress testing)** | Pushes past normal limits to find the breaking point |
| Keep a large number of users active for many hours to determine whether performance deteriorates over time. | **3 (Endurance testing)** | Long-duration test that finds problems like memory leaks and slowdowns |

---

## Q20
A developer is implementing a function that calculates shipping fees. Before writing the implementation, the developer writes a test expecting a $0 fee for orders above a specified free-shipping threshold. The test fails because the function has not yet been implemented. The developer then writes enough code to pass the test and subsequently cleans up the implementation.

Which sequence best describes this process?

- ❌ Red → Refactor → Green
- ❌ Refactor → Green → Red
- ❌ Green → Red → Refactor
- ❌ Write implementation → Refactor → Write test
- ✅ Red → Green → Refactor

**Explanation:** This is Test-Driven Development (TDD): **Red** (write a failing test), **Green** (write the minimum code to pass), **Refactor** (clean up while keeping tests passing).

---
---

# QUIZ 4 – Vue Routing, State Management & E2E Testing

## Q1
A route is defined as

```js
{
  path: '/users/:id',
  component: UserProfile
}
```

The Vue app navigates to /users/123
How can the component access the value 123 in the <template> of the Vue component?

- ❌ route.params.id
  **Wrong.** In a template, the route object is exposed as `$route`, not `route`.
- ❌ route.id
  **Wrong.** The route object doesn't have a top-level `id`, and dynamic segments are under `params`.
- ✅ $route.params.id
  **Right.** `$route` is available in templates, and dynamic segments live in `params`.
- ❌ $router.params.id
  **Wrong.** `$router` is the router instance used for navigating. The current route is `$route`.

---

## Q2
Using Vue Routing, how to redirect users to a receipt page in the <template> of the Vue component?

- ❌ $route('/receipt')
  **Wrong.** `$route` is an object holding the current route and is not callable.
- ❌ $route.push('/receipt')
  **Wrong.** `$route` has no `push` method.
- ❌ $router('/receipt')
  **Wrong.** `$router` is an object, not a function.
- ✅ $router.push('/receipt')
  **Right.** `$router.push()` navigates programmatically to a path.

---

## Q3
A route is defined as

```js
{
  path: '/products/:id',
  name: '/products',
  component: ProductDetails
}
```

Which navigation routes to the product with id 37?
(Select ALL that applies)

- ✅ ```js
  $router.push({
    name: '/products',
    params: { id: 37 }
  })
  ```
  **Right.** Navigating by route *name* with `params` fills in `:id`.
- ✅ $router.push('/products/37')
  **Right.** A full path string matches the route `/products/:id`.
- ✅ $router.push( { path: '/products/37' })
  **Right.** An object with the full path also works.
- ❌ ```js
  $router.push({
    path: '/products',
    params: { id: 37 }
  })
  ```
  **Wrong.** When `path` is provided, `params` is ignored. `/products` alone doesn't match `/products/:id`, so it doesn't reach product 37. (Use `name` with `params`, or put the id in the path.)

---

## Q4
Employees are required to log in before accessing the company's webpage.

Which Vue Router feature is most suitable?

- ❌ Dynamic Route
  **Wrong.** Handles variable URL segments (e.g. `/users/:id`), not access control.
- ✅ Route Guards
  **Right.** Navigation guards (e.g. `beforeEach`) can check authentication and redirect unauthenticated users to login.
- ❌ Named Routes
  **Wrong.** Just a way of naming routes for navigation.
- ❌ Nested Routes
  **Wrong.** For child routes within a parent layout.

---

## Q5
Instead of <a> tag, how do you use Vue Routing for internal navigation?

- ❌ <RouterPath>
  **Wrong.** Not a Vue Router component.
- ✅ <RouterLink>
  **Right.** It renders navigation links that change the route without a full page reload.
- ❌ <RouterView>
  **Wrong.** It is the placeholder where the matched route component is rendered, not a link.
- ❌ <Route>
  **Wrong.** Not a Vue Router component.

---

## Q6
Using Pinia for state management in a Vue app, fill in the following code to share a task list across multiple components.

```js
import { defineStore } from _____(a)_____
import { ref, computed } from 'vue'

export const TaskStore = _____(b)_____('tasks', () => {
  const tasks = ref([])
  const totalTasks = computed(() => {
    return tasks.value.length
  })

  function addTask(task) {
    tasks.value.push(task)
  }

  _____(c)_____{ tasks, totalTasks, addTask}
})
```

- Answer for blank #1: **'pinia'** – `defineStore` is imported from the `pinia` package.
- Answer for blank #2: **defineStore** – the function that creates a store (the setup-store form is `defineStore(id, () => {...})`).
- Answer for blank #3: **return** – a setup store must return the state, computed values and functions it wants to expose.

---

## Q7
Using Pinia for state management in a Vue app, fill in the following code to share a task list across multiple components.

**cart.js**
```js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const CartStore = defineStore('cart', () => {
  const items = ref([])

  const totalPrice = computed(state => {
    return items.value.reduce(
      (sum, item) => sum + item.price, 0
    )
  })

  function addItem(product) {
    items.value.push(product)
  }

  function removeItem(index) {
    items.value.splice(index, 1)
  }

  return { items, totalPrice, addItem, removeItem }
})
```

**ShoppingCart.vue**
```vue
<script setup>
import { CartStore } from '@/stores/cart'

const cart = ______(a)______

const products = [
  { name: 'Popcorn', price: 5.5 },
  { name: 'Soda', price: 2.0 },
  { name: 'Hotdog', price: 3.0 }
]
</script>

<template>
  <h2>Shopping Cart</h2>

  <h3>Add to Cart</h3>
  <button v-for="product in products" @click="______(b)______">
    {{ product.name }} - ${{ product.price.toFixed(2) }}
  </button>

  <hr>

  <h3>Cart Items</h3>
  <ul>
    <li v-for="(item, index) in ______(c)______" :key="index">
      {{ item.name }} - ${{ item.price toFixed(2) }}
      <button @click="cart.removeItem(index)">
        Remove
      </button>
    </li>
  </ul>

  <p>Total Items: {{ cart.items.length }}</p>
  <p>Total Price: ${{______(d)______.toFixed(2) }}</p>

  <p v-if="cart.items.length === 0">
    Your cart is empty.
  </p>
</template>
```

- Answer for blank #1: **CartStore()** – `CartStore` is the store *definition*. Calling it returns the store instance used as `cart`.
- Answer for blank #2: **cart.addItem(product)** – calls the store action with the product from the loop.
- Answer for blank #3: **cart.items** – the store's list of items, rendered with `v-for`.
- Answer for blank #4: **cart.totalPrice** – the store's computed total, formatted with `.toFixed(2)`. In the template it's accessed as a property, not called as a function.

---

## Q8
For each scenario, decide whether to use Vue's built-in reactive API or Pinia for state management.

1. Vue built-in reactive API
2. Pinia

| Scenario | Answer | Why |
|---|---|---|
| A login page stores the value entered into a username textbox before form submission. | **1 (Vue built-in reactive API)** | Local state used by one component only |
| A dropdown component stores whether its menu is expanded | **1 (Vue built-in reactive API)** | Local UI state inside a single component |
| An application has a notification count that appears in the navbar, sidebar and user profile page. | **2 (Pinia)** | Shared across several components/pages |
| A theme (dark/light mode) setting for the entire application. | **2 (Pinia)** | Global, application-wide state |
| A parent component that passes a search keyword to a child component. | **1 (Vue built-in reactive API)** | Handled simply with a `ref` plus props between two components |

---

## Q9
A shopping cart application uses Pinia for state management. Which statements are true?

(Select ALL that applies)

- ❌ State can only be accessed via functions.
  **Wrong.** State is accessed directly as properties of the store (e.g. `cart.items`).
- ✅ State properties are reactive.
  **Right.** State is made of reactive refs, so the UI updates automatically.
- ❌ Computed properties are not allowed in the state.
  **Wrong.** Stores support computed properties (getters), as in the `totalPrice` example above.
- ❌ Every component should maintain its own copy of the cart.
  **Wrong.** The point of Pinia is a single shared store for all components.
- ✅ State can store arrays, objects and primitive values.
  **Right.** Any JavaScript value can be kept in state.
- ✅ Pinia needs to be passed to the Vue app as a plugin.
  **Right.** You must register it with `app.use(createPinia())`.

---

## Q10
A Vue application contains the following route. The link navigates to the Receipt page showing the text 'Receipt' as the header.

```html
<RouterLink to="/receipt">
  Receipt
</RouterLink>
```

Which Playwright assertion would be appropriate after the navigation link is clicked?

Select ALL that applies.

- ✅ toBeVisible()
  **Right.** Verifies the 'Receipt' header is visible on the new page.
- ❌ click()
  **Wrong.** `click()` is an action, not an assertion.
- ✅ toHaveText()
  **Right.** Verifies the header's text is 'Receipt'.
- ❌ toHaveCount()
  **Wrong.** It checks how many elements match a locator, which doesn't test the navigation or header content here.
- ✅ toHaveURL()
  **Right.** Verifies that navigation went to the `/receipt` URL.

---

## Q11
A login form contains the following

```html
<input value="john@example.com">
```

Which assertion should verify the input value?

- ❌ toHaveText
  **Wrong.** It checks an element's text content, and an `<input>` holds a *value*.
- ❌ toContainText
  **Wrong.** Same issue. It checks text content, not the input's value.
- ✅ toHaveValue
  **Right.** It checks the value of `<input>`, `<textarea>` and `<select>` elements.
- ❌ toHaveTitle
  **Wrong.** It checks the page `<title>`.

---

## Q12
A login form contains the following

```html
<input
  placeholder="Username"
/>
<button>
  Login
</button>
```

Which Playwright code correctly fills the username?

- ✅ ```js
  await page
    .getByPlaceholder('Username')
    .fill('John')
  ```
  **Right.** Finds the input by its placeholder and fills it.
- ❌ ```js
  await page
    .getByText(Username')
    .fill('John')
  ```
  **Wrong.** `getByText` matches text content, not placeholders (and the string literal is malformed).
- ❌ ```js
  await page
    .locator('button')
    .fill('John')
  ```
  **Wrong.** `fill` works on input-like elements, and this targets the button.
- ❌ ```js
  await page
    .getByRole('button')
    .fill('John')
  ```
  **Wrong.** Same issue. It targets the button, which can't be filled.

---

## Q13
A login form contains the following

```html
<label>Email</label>
<input
  type="email"
  aria-label="Email"
/>
```

Which locators will successfully locate the input?

Select ALL that applies.

- ✅ page.locator('input[type="email"]')
  **Right.** A valid CSS selector that matches the input.
- ✅ ```js
  page.getByRole('textbox', {
    name: 'Email'
  })
  ```
  **Right.** `type="email"` inputs have the `textbox` role, and `aria-label` supplies the accessible name "Email".
- ❌ page.getByRole('input')
  **Wrong.** `input` isn't an ARIA role.
- ❌ page.getByText('Email')
  **Wrong.** It would match the `<label>` text, not the input.
- ❌ page.locator('email')
  **Wrong.** This looks for an `<email>` element, which doesn't exist.
- ✅ page.getByLabel('Email')
  **Right.** `getByLabel` also matches an element's `aria-label`.

---

## Q14
Consider the following HTML file:

```html
<!DOCTYPE html>
<head>
  <title>Shopping Cart</title>
</head>
<body>
  <label for="promo-input">Promo Code</label>
  <input type="text" id="promo-input" />

  <button id="apply-btn" onclick="document.getElementById('cart-total').textCo…
    Apply
  </button>

  <div>
    Total: <span id="cart-total">$100.00</span>
  </div>
</body>
</html>
```

Consider the following corresponding Playwright test script:

```js
import { test, expect } from '@playwright/test';

test('apply discount code', async ({ page }) => {
  await page.goto('https://test.com/cart');
  await page.getByLabel('Promo Code').fill('SAVE20');
  await page.getByRole('button', { name: 'Apply' }).click();
  await expect(page.locator('#cart-total')).toHaveText('$80.00');
});
```

Suppose a developer changes the HTML element IDs as follows in the HTML file:

promo-input is changed to promo-code-input.
apply-btn is changed to apply-promo-btn.
cart-total is changed to order-total.

Which statement best describes the effect of these changes on the Playwright test script?

- ❌ The test will fail because changing any HTML element ID invalidates all locators on the page.
  **Wrong.** Only locators that depend on the changed IDs break. Label-based and role-based locators don't use IDs.
- ❌ The test will pass because Playwright automatically updates its locators when HTML element IDs change.
  **Wrong.** Playwright never rewrites locators.
- ❌ The test will fail because all three IDs are referenced, either directly or indirectly, by the test script.
  **Wrong.** Only `cart-total` is referenced by the script. The label and role locators match by label text and accessible name.
- ✅ The test will fail because page.locator('#cart-total') will no longer find the total element, even though the label-based and role-based locators will still work.
  **Right.** `#cart-total` is a CSS ID selector tied directly to the old ID, so it breaks. `getByLabel('Promo Code')` and `getByRole('button', { name: 'Apply' })` rely on visible label text and accessible name, so they keep working. This is why user-facing locators are more resilient than ID selectors.
- ❌ The test will fail because getByLabel('Promo Code') depends on the input element's ID, and getByRole('button', {name:'Apply'}) depends on the button's ID.
  **Wrong.** `getByLabel` uses the label text and `getByRole` uses the role and visible name. Neither uses the button's ID.

---

## Q15
Which type of test best describes the following?

```
1 mount(LoginForm)
2 fill inputs
3 click login button
4 verify validation message
```

- ❌ End-to-end test
  **Wrong.** E2E runs the whole app in a real browser, but this only mounts a single component.
- ❌ Load test
  **Wrong.** Load tests measure performance under many users.
- ✅ Component test
  **Right.** `mount(LoginForm)` renders one component in isolation, interacts with it, and verifies its output.
- ❌ Unit test
  **Wrong.** Unit tests target individual functions or logic, not a mounted, interacted-with component.

---

## Q16
A team is developing an online course registration system. They want to verify that a student can successfully register for a course through the application.

Which of the following tests is the best example of end-to-end testing?

- ✅ Use a browser to log in as a student, search for a course, click Register, and verify that the application displays the successful registration and the course appears in the student's registered-course list.
  **Right.** This exercises the complete user workflow through the real UI.
- ❌ Test whether the registration component displays the correct error message when given an invalid course ID as a prop.
  **Wrong.** This is a component test.
- ❌ Test whether the function that calculates the remaining seats returns the correct number when given the total capacity and current enrolment.
  **Wrong.** This is a unit test.
- ❌ Test whether the registration service correctly saves a student's course enrolment to the database when called directly.
  **Wrong.** This tests a service and database directly, bypassing the UI, so it is not E2E.
- ❌ Test whether the registration service correctly communicates with the database by invoking both components in a test environment.
  **Wrong.** This is an integration test.

---

## Q17
Match each scenario to the most appropriate testing tool, either Vitest or Playwright.

1. Vitest
2. Playwright

| Scenario | Answer | Why |
|---|---|---|
| Verify that a product appears in the cart after a user clicks "Add to Cart" | **2 (Playwright)** | A user flow through the browser UI |
| Test a Pinia computed property that computes the total number of items in a cart | **1 (Vitest)** | Pure store/logic test, with no browser needed |
| Test that clicking a Vue Router link navigates to the correct page | **2 (Playwright)** | Requires a real browser and URL navigation |
| Test a Pinia function that updates a property after receiving API data | **1 (Vitest)** | Store logic test (the API can be mocked) |
| Verify a user can login | **2 (Playwright)** | A complete user workflow (E2E) |

---

## Q18
A Vue application uses Props, Emits, Axios, Vue Router, Pinia, ViTest and Playwright.

Match the responsibility to the correct feature:

1. Pinia
2. Vue Router
3. Props
4. Emits
5. Playwright
6. Vitest
7. Axios

| Responsibility | Answer | Why |
|---|---|---|
| Parent component → Child component communication | **3 (Props)** | Props pass data down from parent to child |
| Navigation between pages | **2 (Vue Router)** | Handles routes and page navigation |
| Shared global state | **1 (Pinia)** | Central store shared across components |
| Test functions, composables and stores | **6 (Vitest)** | Unit-level test runner for logic, composables and stores |
| API communication | **7 (Axios)** | HTTP client for calling APIs |
| Test complete user workflows | **5 (Playwright)** | End-to-end browser testing |
| Child component → Parent component communication | **4 (Emits)** | Events emitted upward from child to parent |

---

# QUIZ 5 – CSS Quiz (Kahoot, Week 2)

## Q1
Which CSS selector has the highest specificity priority when styling an element?

- ❌ Universal selector `*`
  **Wrong.** The universal selector has a score of (0,0,0): the easiest to override.
- ❌ Element selector e.g. `p`
  **Wrong.** An element (or pseudo-element) scores (0,0,1), the lowest non-zero weight.
- ✅ Id selector e.g. `#id`
  **Right.** An id scores (1,0,0), more than any number of classes or elements.
- ❌ Class selector e.g. `.cls`
  **Wrong.** A class, attribute selector or pseudo-class scores (0,1,0), lower than an id.

**Lesson (specificity):**

| Selector type | Example | Score (ID, Class, Element) | Rank |
|---|---|---|---|
| ID | `#header` | (1, 0, 0) | 1 (highest) |
| Class / attribute / pseudo-class | `.btn`, `[type="text"]`, `:hover` | (0, 1, 0) | 2 |
| Element / pseudo-element | `p`, `div`, `::before` | (0, 0, 1) | 3 |
| Universal | `*` | (0, 0, 0) | 4 (lowest) |

**Exam traps:** an inline `style="…"` beats an id. `!important` overrides every score (it is a declaration flag, not a selector score). Combinators (` `, `>`, `+`, `~`) add nothing. On a tie, the **later rule** wins.

---

## Q2
How does `box-sizing: border-box` alter an element's dimensional calculations?

- ❌ Adds padding outside the specified width
  **Wrong.** That is `content-box` (the default).
- ✅ Includes padding and border inside the specified width and height
  **Right.** With `border-box` the width you set is the final rendered width; the content area shrinks to make room.
- ❌ Removes borders from total element dimensions
  **Wrong.** Borders are still drawn; they are just counted inside the width.
- ❌ Converts margin spacing into padding automatically
  **Wrong.** Margin is always outside the box and is never converted.

**Lesson (`width: 200px`, `padding: 20px`, `border: 5px`):**

| | `content-box` (default) | `border-box` (recommended) |
|---|---|---|
| Width applies to | content only | content + padding + border |
| Content width | 200px | 150px (adjusted) |
| Total rendered width | 200 + 40 + 10 = **250px** | **200px** |
| Effect | element becomes larger than specified | element stays the size you set |

---

## Q3
In `grid-template-columns: 200px 1fr 3fr;`, what does `1fr` represent?

- ❌ 1 fixed resolution pixel
  **Wrong.** `fr` is not a pixel; it stands for "fractional unit".
- ❌ 1 unit relative to font size
  **Wrong.** That describes `em` / `rem`.
- ❌ 1 percent of screen height
  **Wrong.** That would be `1vh`.
- ✅ 1 fraction of available container space
  **Right.** `fr` divides only the **remaining** free space after fixed tracks and gaps.

**Lesson (container 1200px, gap 20px):** fixed 200px first, then free space = 1200 − 200 − (20 + 20) = 960px. Total fractions = 1 + 3 = 4, so `1fr` = ¼ × 960 = **240px** and `3fr` = ¾ × 960 = **720px**.

| | `fr` | `%` |
|---|---|---|
| Calculation base | remaining space after fixed tracks and gaps | total container width |
| With a px column | adjusts around it | ignores it, so it can overflow |
| Example | `200px 1fr 3fr` fits | `200px 25% 75%` = 200 + 100% → overflow |

**Trap:** a column will not shrink below its content width by default; use `minmax(0, 1fr)` to allow it.

---

## Q4
An element with `position: absolute` is removed from the normal document flow.

- ✅ True
  **Right.** It no longer takes up space; its neighbours close up as if it were not there. It is placed relative to its nearest positioned (non-`static`) ancestor.
- ❌ False
  **Wrong.** Only `static` and `relative` stay in the normal flow.

**Lesson (positioning keywords):**

| Value | Positioned relative to | In normal flow? | Takes up space? |
|---|---|---|---|
| `static` (default) | n/a | yes | yes |
| `relative` | its own normal position | yes | yes (original space kept) |
| `absolute` | nearest positioned ancestor | **no** | **no** |
| `fixed` | the viewport | **no** | **no** (stays on scroll) |
| `sticky` | nearest scrolling ancestor | yes, until it sticks | yes, before sticking |

**Traps:** `z-index` only works on positioned elements; `sticky` needs an offset such as `top: 0`.

---

## Q5
Based on the CSS box model, order the following from the outermost (1) to the innermost (4); i.e. 1 contains 2, which contains 3, which contains 4.

| Item | Answer | Why |
|---|---|---|
| Content | **4** | The text or image itself: innermost |
| Padding | **3** | Space between the content and the border |
| Border | **2** | Wraps the padding and content |
| Margin | **1** | Outermost space, outside the border |

**Order:** Margin → Border → Padding → Content.

---

## Q6
Which property must be set on a `<table>` for text truncation (`text-overflow: ellipsis`) to work in cells?

- ✅ `table-layout: fixed;`
  **Right.** With `fixed`, column widths come from the table width and first row, so cells can be narrower than their text and the ellipsis can appear.
- ❌ `border-collapse: collapse;`
  **Wrong.** It only merges cell borders into one line.
- ❌ `display: inline-table;`
  **Wrong.** It changes how the table sits in the line, not how cells are sized.
- ❌ `box-sizing: border-box;`
  **Wrong.** It changes how width is counted, not table layout.

**Lesson:** the cell also needs all of these together: `max-width` (or a fixed width), `white-space: nowrap`, `overflow: hidden` and `text-overflow: ellipsis`. Setting only `text-overflow: ellipsis` does nothing. Other table basics: `border-collapse: collapse` avoids double borders, `tr:hover` highlights a row, `tr:nth-child(even)` gives stripes.

---

## Q7
If a flex container is set to `flex-direction: column`, which property controls the HORIZONTAL alignment of the flex items?

- ✅ `align-items`
  **Right.** With `column` the main axis is vertical, so the cross axis is horizontal, and `align-items` works on the cross axis.
- ❌ `justify-content`
  **Wrong.** It aligns along the main axis, which is now vertical.
- ❌ `text-align`
  **Wrong.** It aligns text inside each item, not the items in the container.
- ❌ `flex-wrap`
  **Wrong.** It only decides whether items wrap onto new lines.

**Lesson:** do not memorise "horizontal vs vertical", memorise **main vs cross**.

| `flex-direction` | Main axis | `justify-content` aligns | `align-items` aligns |
|---|---|---|---|
| `row` (default) | horizontal | horizontally | vertically |
| `column` | vertical | vertically | **horizontally** |

---

## Q8
In `grid-template-columns: repeat(4, 1fr);`, which rule spans an element across the FULL grid width?

- ❌ `grid-column: 1 / 4;`
  **Wrong.** Line 4 is the start of the last column, so this spans only 3 columns.
- ✅ `grid-column: 1 / -1;`
  **Right.** `-1` means the last grid line, so the item spans from the first line to the last, however many columns there are.
- ❌ `grid-column: span 4 / 0;`
  **Wrong.** Not a valid line pair; there is no line 0.
- ❌ `grid-column: 1 / max;`
  **Wrong.** `max` is not a valid grid line value.

**Lesson:** N columns have **N + 1** vertical lines, numbered from 1 (not 0). The end line is exclusive (the item stops before it). With 4 columns the lines are 1 2 3 4 5, so `1 / 5` and `1 / -1` both span everything.

---

## Q9
Which classes make a column take 50% width on tablets (768px and up) but stack full-width on mobile?

- ❌ `col-sm-6`
  **Wrong.** `sm` starts at 576px, so it is already 50% on large phones.
- ✅ `col-md-6`
  **Right.** `md` starts at 768px: 6 of 12 columns = 50%. Below 768px no rule applies, so the column stacks at 100%.
- ❌ `col-lg-6`
  **Wrong.** `lg` starts at 992px, so tablets would still be stacked.
- ❌ `col-6`
  **Wrong.** With no breakpoint it is 50% at every width, including mobile.

**Lesson (Bootstrap breakpoints, mobile-first, 12 columns per row):**

| Class | Extra small | Small | Medium | Large | Extra large | XXL |
|---|---|---|---|---|---|---|
| Prefix | `col-*` | `col-sm-*` | `col-md-*` | `col-lg-*` | `col-xl-*` | `col-xxl-*` |
| From | < 576px | 576px | 768px | 992px | 1200px | 1400px |

---

## Q10
Given the code below, what do you expect to see when the screen is 700px wide?

```html
<div class="container border border-dark p-3">
  <div class="row g-2">
    <div class="col-12 col-md-8 col-lg-6 bg-primary text-white p-3">Box A</div>
    <div class="col-6 col-md-4 col-lg-3 bg-secondary text-white p-3">Box B</div>
    <div class="col-6 col-md-12 col-lg-3 bg-success text-white p-3">Box C</div>
  </div>
</div>
```

- ❌ Boxes A, B and C are all on the same row.
  **Wrong.** Box A is 12 of 12 columns, so it fills a row alone.
- ❌ Boxes A, B and C are all on different rows.
  **Wrong.** B and C are 6 + 6 = 12, so they fit side by side.
- ❌ Boxes A and B on first row, box C on second row
  **Wrong.** A takes the whole first row, so B cannot join it.
- ✅ Box A on first row, boxes B and C on second row.
  **Right.** 700px is below `md` (768px), so the `col-md-*` and `col-lg-*` classes do not apply. Only the base classes count: A is `col-12`, B and C are `col-6` each.
