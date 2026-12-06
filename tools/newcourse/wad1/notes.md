## 1. HTML Pages

### Tags, elements and the page skeleton

HTML describes the **structure** of a page. Tags tell the browser how to present each piece, and most come in pairs: an opening tag and a closing tag.

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My First Web Page</title>
  </head>
  <body>
    <h1>Hello World!</h1>
    <!-- a comment: not shown, but visible in View Source -->
    <p>This is my first web page.</p>
  </body>
</html>
```

| Part | What it does |
|---|---|
| `<!DOCTYPE html>` | Says the file is HTML5. It must be the first line. |
| `<head>` | Information about the page, such as the title. |
| `<title>` | The text on the browser tab. |
| `<body>` | Everything the visitor sees. |

**Void elements** have no closing tag: `<br>`, `<hr>`, `<img>`, `<input>`.

HTML5 is forgiving and not case-sensitive. **XHTML** is the strict version: lowercase tags only, and every tag closed (`<br />`).

### Text and lists

| Tag | Use |
|---|---|
| `<h1>` to `<h6>` | Headings, from most to least important |
| `<p>` | Paragraph |
| `<div>` | A generic block that groups other elements |
| `<strong>` | Important text, shown bold |
| `<em>` | Emphasised text, shown italic |
| `<u>` | Underlined text |

```html
<ul>
  <li>Apple</li>
  <li>Orange</li>
</ul>
<ol>
  <li>Red</li>
  <li>Blue</li>
</ol>
```

`<ul>` is a bulleted list and `<ol>` is a numbered list. Both hold `<li>` items.

### Links, images and ids

```html
<a href="https://www.example.com">Click here</a>
<img src="image.jpg" alt="Cute puppy" width="90" height="100">
```

- `href` is where the link goes.
- `src` is the image file. `alt` is the text used when the image cannot be seen.

An `id` names one element, so a link can **jump** to it with `#`:

```html
<a href="#bottom">Jump to the bottom</a>
...
<p id="bottom">Bottom section</p>
```

### Relative and absolute paths

A path in `href` or `src` is worked out from where the current page sits.

| Path | Meaning |
|---|---|
| `extra/extra.html` or `./extra/extra.html` | Start in the **current** folder |
| `../is113/lecture1.txt` | Go up to the **parent** folder first |
| `/is113/lecture1.txt` | Start from the **root** folder of the server |

<div class="callout tip">
A path starting with `/` works from any page on the site. A relative path breaks if you move the page to another folder.
</div>

### Tables

```html
<table border="1">
  <caption>Student grades</caption>
  <tr>
    <th>Name</th>
    <th>Grade</th>
  </tr>
  <tr>
    <td>Jane Lee</td>
    <td>A</td>
  </tr>
</table>
```

- `<tr>` is a row, `<th>` a header cell, `<td>` a data cell.
- `<caption>` titles the table. `<thead>`, `<tbody>` and `<tfoot>` group rows by meaning.
- `colspan` makes a cell cover several columns; `rowspan` several rows.

Borders: `border="1"` is the old quick way. The modern way is CSS, for example `<table style="border: 1px solid black;">`.

## 2. HTML Forms

### The form element

A form collects input and sends it to a server.

```html
<form action="/process-form" method="get">
  <label for="fullName">Name:</label>
  <input type="text" id="fullName" name="fullName">
  <button type="submit">Send</button>
</form>
```

| Attribute | Meaning |
|---|---|
| `action` | The URL that receives the data |
| `method` | `get` (default) or `post` |
| `name` | The **key** the server sees. A control without `name` is not sent. |
| `id` and `for` | Tie a `<label>` to its control. Not sent to the server. |

### Text controls

```html
<input type="text" name="title">
<input type="email" name="email">
<input type="password" name="password">
<input type="hidden" name="isbn" value="1234567">
<textarea name="comment" rows="2" cols="30">No comments!</textarea>
```

- `password` hides what is typed on screen.
- `hidden` is never shown but is still submitted. It carries values such as a record id.
- A `<textarea>` takes its starting text **between** the tags, not in a `value` attribute.

- `placeholder="..."` shows a grey hint inside the box until the user types.
- `type="number"` accepts only numbers. The browser still sends the value as a **string**.
- `&nbsp;` is a non-breaking space, useful for spacing labels and boxes.
- `<button type="submit">` is the clickable button that sends the form.

### Radio buttons and checkboxes

```html
<input type="radio" name="color" value="Red"> Red
<input type="radio" name="color" value="Blue" checked> Blue

<input type="checkbox" name="fruit" value="Apple"> Apple
<input type="checkbox" name="fruit" value="Pear"> Pear
```

- Radios sharing one `name` form a group: **only one** can be selected.
- Checkboxes sharing one `name` allow **any number**.
- `value` is what gets sent. `checked` selects it when the page loads.

### Drop-down lists

```html
<select name="course">
  <option value="">--Please select--</option>
  <option value="WD">Web Development</option>
  <option value="DS" selected>Data Science</option>
</select>
```

The server receives the `value` of the chosen option, not the text on screen. `multiple` allows several choices and `size` sets how many rows show.

### GET and POST

| | GET | POST |
|---|---|---|
| Purpose | Retrieve or search data | Send data to create or change something |
| Where the data goes | In the URL query string | In the request body |
| Visible in the URL | Yes | No |
| Bookmarkable with data | Yes | No |

A GET form with `name="fullName"` produces a URL like `/process-form?fullName=Alex`.

## 3. JavaScript Basics

### JavaScript next to Python

| Concept | JavaScript | Python |
|---|---|---|
| Print | `console.log("Hello");` | `print("Hello")` |
| Variable | `let x = 5;` | `x = 5` |
| If | `if (x > 0) { ... }` | `if x > 0:` |
| For loop | `for (let i = 0; i < 5; i++) { ... }` | `for i in range(0, 5, 1):` |
| Function | `function greet() { ... }` | `def greet():` |
| List | `let nums = [1, 2, 3];` | `nums = [1, 2, 3]` |
| Dictionary | `let user = {name: "Alice"};` | `user = {"name": "Alice"}` |
| Nothing | `null` | `None` |
| Equality | `==` loose, `===` strict | `==` only |
| Comment | `//` one line, `/* */` many | `#` |

JavaScript uses braces for blocks, so indentation is only for readability. Python uses indentation as the syntax.

### Running JavaScript

JavaScript makes pages interactive. It runs in the browser, and with **Node.js** it also runs on a server.

```html
<script>
  console.log("Hello");
</script>
```

Debug with `console.log()`, the browser console (right-click, Inspect, Console) and breakpoints in the Sources tab.

Semicolons are usually inserted for you, but write them: a line starting with `[` can be glued to the line above.

**Where to put the script.** Code can sit in `<head>` or `<body>`. Put it in `<head>` only if it must run **before** the page is drawn. Most of the time put it at the bottom of `<body>`, after the elements it uses.

```html
<body>
  <script>
    document.write("Hello World!");
  </script>
</body>
```

`document` is the object for the page shown in the window, and `document.write()` writes text into it. `type="text/javascript"` is optional.

**Comments:** `// one line` and `/* many lines */`. A multi-line comment is a good place for a function's precondition and postcondition.

### let, const and var

| Keyword | Reassign? | Redeclare? | Scope |
|---|---|---|---|
| `const` | No | No | Block |
| `let` | Yes | No | Block |
| `var` | Yes | Yes | Function |

```js
console.log(x); // undefined, because var is hoisted
var x = 5;

const pi = 3.14;
pi = 3.14159;   // TypeError: Assignment to constant variable
```

Use `const` by default, `let` when the value changes, and avoid `var`.

**Naming:** `camelCase` for variables and functions, `ALL_CAPS` for fixed constants. A name cannot start with a digit.

`var` is best avoided for three reasons:

1. It is **function-scoped**, not block-scoped, which causes bugs inside loops and `if` blocks.
2. It is **hoisted** to the top without its value, so using it early gives `undefined` instead of an error.
3. It can be **redeclared** in the same scope and silently overwrite a value.

```js
var score = 10;
var score = 20;  // allowed

let level = 1;
let level = 2;   // SyntaxError: 'level' has already been declared
```

A name may start with a letter, `_` or `$`, never a digit. Functions are named as **verbs** that say what they do: `calculateTotal(price, tax)`, `isAdult(age)`.

### Data types and conversion

JavaScript is **dynamically typed**: a variable can hold a number now and a string later.

| Value | `typeof` |
|---|---|
| `3.14` | `"number"` (there is only one number type) |
| `"John"` | `"string"` |
| `false` | `"boolean"` |
| `let y;` | `"undefined"` |
| `[1, 2]` or `{a: 1}` | `"object"` |
| a function | `"function"` |

```js
"100" / "10"   // 10      (strings converted to numbers)
"100" - "10"   // 90
"100" + "10"   // "10010" (+ joins strings)

Number("10.33")      // 10.33
Number("10,33")      // NaN
parseInt("10 years") // 10
parseInt("years 10") // NaN
(9.656).toFixed(2)   // "9.66" (a string)
```

`NaN` means "not a number". Test for it with `isNaN()` or `Number.isNaN()`.

**Numbers.** There is one number type: a 64-bit floating point value. `34` and `34.00` are the same, and `123e5` is `12300000`.

**Strings.** Use single or double quotes. `+` joins them and `.length` counts characters. To put a quote inside, use the other kind or escape it:

```js
'Love all; "trust" a few'
"Love all; \"trust\" a few"
```

More conversion helpers:

```js
(100 + 23).toString()   // "123"
parseFloat("10.33")     // 10.33
parseFloat("10 20 30")  // 10 (stops at the first space)
typeof NaN              // "number"  (NaN is a special number)
isNaN(100 / "y")        // true
Number.isNaN("NaN")     // false (only the real NaN counts)
```

**Mixed arithmetic.** `+` prefers strings; `-`, `*` and `/` prefer numbers.

| Expression | Result |
|---|---|
| `5 + "34"` | `"534"` |
| `5 - "4"` | `1` |
| `true + true` | `2` (true is 1) |
| `false - true` | `-1` |
| `"Bob" - "bill"` | `NaN` |
| `" " + 0` | `" 0"` |

### Operators and comparison

- Arithmetic: `+ - * / % **`
- Shorthand: `x += y`, `i++`, `i--`
- Logic: `&&`, `||`, `!`
- Ternary: `x > y ? x : y`

```js
let x = 5;      // assignment
x == "5"        // true:  converts types, then compares
x === "5"       // false: type and value must both match
x !== "5"       // true
```

Prefer `===` and `!==`.

Strings are compared **character by character** by their character codes. Capitals come before lowercase letters, so `"A" < "B"` and `"a" > "A"` are both true, and `"b" < "A"` is false.

`%` gives the remainder: `10 % 5` is `0` and `5 % 10` is `5`. `**` is the power: `2 ** 3` is `8`.

### Branching

```js
let age = Number(prompt("What is your age?"));
if (age < 18) {
  alert("Too young to drive");
} else if (age > 18) {
  alert("Enjoy the ride!");
} else {
  alert("First year of driving");
}
```

`prompt()` returns a **string**, so convert it before doing arithmetic.

These values count as **false** in a condition: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Everything else, including `[]` and `"0"`, counts as true.

### Loops

```js
for (let i = 0; i < 3; i++) { console.log(i); }

while (i < 10) { i++; }

for (const shark of ["white", "tiger"]) { console.log(shark); } // values

for (const prop in person) { console.log(person[prop]); }       // keys
```

- `for...of` gives the **values** of an array or string. It does not work on plain objects.
- `for...in` gives the **keys** of an object (for an array, the indexes).
- `break` leaves the loop; `continue` skips to the next round.

`do...while` runs the body once first, then checks the condition:

```js
let n = 0;
do { n++; } while (n < 3);
```

To build HTML from an array, join the pieces into one string:

```js
let list = "<ul>";
for (const s of ["SOSS", "SCIS"]) { list += "<li>" + s + "</li>"; }
list += "</ul>";
```

### Handling errors

```js
try {
  const user = JSON.parse(text);
  console.log(user.name);
} catch (err) {
  console.log("Invalid JSON");
} finally {
  console.log("Always runs");
}
```

When a line in `try` throws, the rest of `try` is skipped and `catch` runs. `finally` runs either way.

## 4. Strings, Arrays & Objects

### String properties and methods

`length` is a **property** (no brackets). The rest are **methods**. Strings never change: each method returns a new value.

| Call on `"Apple, Banana"` | Result |
|---|---|
| `.length` | `13` |
| `.indexOf("an")` | `8` (`-1` if missing) |
| `.lastIndexOf("a")` | `12` |
| `.slice(7, 13)` | `"Banana"` (end not included) |
| `.slice(1)` | `"pple, Banana"` |
| `.toUpperCase()` | `"APPLE, BANANA"` |
| `.replace("a", "o")` | replaces the **first** match only |
| `.split(", ")` | `["Apple", "Banana"]` |

`trim()` removes spaces from both ends. `split("")` splits into single characters.

```js
const reversed = "level".split("").reverse().join("");
```

| Call on `" Hello World! "` or `"Apple, Banana, Kiwi"` | Result |
|---|---|
| `.trim()` | `"Hello World!"` |
| `.toLowerCase()` | all lowercase |
| `.substring(5, 9)` | characters 5 up to, not including, 9 |
| `.lastIndexOf("EFG", 3)` | only looks at starts at or before index 3, so `-1` if it starts later |

`indexOf` and `lastIndexOf` return the **position**, so check for `-1` before using it.

### Arrays

```js
const schools = ["SCIS", "SOA", "SOL"];
schools[1];       // "SOA" (indexes start at 0)
schools.length;   // 3
```

| Method | Effect |
|---|---|
| `push(x)` | Add at the **end** |
| `pop()` | Remove from the end |
| `unshift(x)` | Add at the **start** |
| `shift()` | Remove from the start |
| `slice(a, b)` | Copy of items `a` up to, not including, `b` |
| `join(", ")` | Items as one string |

`sort()` and `reverse()` change the array itself.

An array is a special object whose keys are the indexes `0, 1, 2 ...`. `typeof []` is `"object"`, so use `Array.isArray()` to tell an array from other objects.

```js
const cars = ["Saab", "Volvo", "BMW"];
cars.sort();           // sorts in place, and returns the array
cars.length;           // 3
```

### Array methods that take a function

These methods receive a small function to run on each item. `(v) => v > 18` is that function written in the short **arrow** form: `v` is the item, and the part after `=>` is what it returns (chapter 5 covers functions in full).

```js
const numbers = [45, 4, 9, 16, 25];

numbers.filter((v) => v > 18);  // [45, 25]  every match
numbers.find((v) => v > 18);    // 45        first match only
numbers.forEach((v) => console.log(v)); // returns undefined
```

The function can take three arguments: `value`, `index`, `array`.

### Objects

```js
const user = { name: "Mary", age: 26 };

user.name;          // dot notation
user["name"];       // bracket notation
user.age = 50;      // change
user.pets = ["Cat"];// add
delete user.age;    // remove
```

| Helper | Gives |
|---|---|
| `Object.keys(obj)` | array of property names |
| `Object.values(obj)` | array of values |
| `Object.entries(obj)` | array of `[key, value]` pairs |
| `Array.isArray(v)` | whether `v` is an array |
| `Number.isInteger(v)` | whether `v` is a whole number |

- **Bracket notation** is needed when the key is in a variable or has odd characters: `user[key]`.
- `Number.isNaN(v)` is true only for the real `NaN`.
- A method is a property that holds a function, so `user.addHobby("x")` calls it.

### References: copying is not cloning

```js
const person = { firstName: "Ariana" };
const newPerson = person;   // same object, second name
person.firstName = "Prince";
newPerson.firstName;        // "Prince"
```

Arrays and objects are assigned **by reference**. Assigning does not copy, so a change through either name is seen by both.

A `const` object can still have its properties changed. `const` only stops the name from pointing somewhere else.

## 5. Functions, Classes & Modules

### Three ways to write a function

```js
function sayHi() { console.log("Hi!"); }      // named
const sayHi2 = function () { console.log("Hi!"); }; // anonymous
const sayHi3 = () => { console.log("Hi!"); }; // arrow
```

An arrow function with no braces returns its expression: `const double = (x) => x * 2;`

A variable declared inside a function exists only inside it.

### Functions are values

A function can be stored, passed in and returned, and can have properties.

```js
function sayHello(name) { return "Hello, " + name + "!"; }

function greetUser(greetingFn, userName) {
  console.log(greetingFn(userName));
}

greetUser(sayHello, "Alice"); // Hello, Alice!
```

`sayHello` passes the function itself. `sayHello()` calls it and passes the result.

A function is also an **object**, so it can carry properties:

```js
function toCelsius(f) { return (5 / 9) * (f - 32); }
typeof toCelsius;              // "function"
toCelsius instanceof Object;   // true
toCelsius.description = "Converts Fahrenheit to Celsius";
```

### Callbacks and setTimeout

A **callback** is a function passed to another function to be run later.

```js
console.log("A");
setTimeout(() => console.log("B"), 3000);
console.log("C");
// A, C, then B after 3 seconds
```

`setTimeout` does not pause the program. The following lines run first.

### Methods and this

```js
const user = {
  hobby: ["swimming"],
  addHobby: function (h) {
    this.hobby.push(h);
  }
};
user.addHobby("cycling");
```

Inside a method, `this` is the object that owns it. Without `this.`, `hobby` is not defined.

What `this` means depends on where it is used:

| Where | `this` is |
|---|---|
| In an object or class method | the object that owns the method |
| On its own | the global object |
| In an event handler | the element that received the event |

### Classes

```js
class Student {
  constructor(name, school) {
    this.name = name;
    this.school = school;
  }
  introduce() {
    console.log(this.name + " from " + this.school);
  }
}

const s1 = new Student("Hailey", "SCIS");
s1.introduce(); // Hailey from SCIS
```

A **class** is the blueprint; `new` makes an **object** from it. `constructor` sets up each object's data.

Many objects can come from one class, each with its own data:

```js
const s2 = new Student("Jisoo", "SOSS");
s2.introduce(); // Jisoo from SOSS
```

### Modules: why and which kind

A **module** is a file whose code can be reused elsewhere. It makes code easier to read and maintain, and keeps names out of the global scope.

| | ES Modules | CommonJS |
|---|---|---|
| Export | `export`, `export default` | `module.exports`, `exports.x` |
| Import | `import ... from` | `require()` |
| Used in | Browsers | Node.js (default) |

Why use modules:

- **Reusability**: write once, use in many files.
- **Readability**: each file does one job.
- **Maintainability**: a bug or change stays in one place.
- **No global pollution**: names in one file cannot clash with another.
- **Encapsulation**: export only what others need and keep the rest hidden.

ES modules often use the `.mjs` extension and CommonJS `.cjs`, but plain `.js` works for both.

### CommonJS (used on the server)

```js
// utils.js
function add(x, y) { return x + y; }
const PI = 3.14;
module.exports = { add, PI };

// main.js
const { add, PI } = require("./utils");
const { add: sum } = require("./utils"); // rename
const utils = require("./utils");        // whole object
```

To export one thing only:

```js
// logger.js
module.exports = (message) => console.log("LOG:", message);

// app.js
const log = require("./logger");
```

Assigning `module.exports = ...` **replaces** everything exported before it.

One file can have a **main export** and extra named ones:

```js
// logger.js
function log(message) { console.log("LOG:", message); }
function warn(message) { console.log("WARNING:", message); }
module.exports = log;        // main export
module.exports.warn = warn;  // extra named export

// app.js
const log = require("./logger");
const { warn } = require("./logger");
```

### ES Modules

```js
// utils.js
export function add(x, y) { return x + y; }
export default function log(m) { console.log("LOG:", m); }

// main.js
import log, { add } from "./utils.js";
import * as utils from "./utils.js";
```

Named imports use braces and the exact name. The default import has no braces and may be given any name.

Rename an import with `as` to avoid a clash:

```js
import { add as sum } from "./utils.js";
sum(1, 2); // 3
```

## 6. Node, npm & Express Routing

### Node.js

Node.js runs JavaScript **outside the browser**, on Google's V8 engine. One language then serves both front end and back end.

```powershell
node server.js
```

The server keeps running until you press Ctrl + C. `http://localhost:8000` is your own machine on port 8000.

Node.js is a runtime, not a language. It suits fast, data-heavy and real-time apps, and lets you write the front end and back end in the same language.

The built-in `http` module can already run a server, but you must handle every URL by hand:

```js
const http = require("http");
const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Hello from the server");
  }
});
server.listen(8000, "localhost");
```

You will not write this in the course. Express does the same job with much less code.

### npm and package.json

```powershell
npm init -y
npm install express
npm install -g nodemon
npm uninstall express
```

| Item | What it is |
|---|---|
| `package.json` | Project details, dependencies and scripts |
| `package-lock.json` | The exact versions installed |
| `node_modules` | The downloaded packages |
| `npm install` | Installs everything listed in `package.json` |
| `npm run start` | Runs the `start` script |
| `-g` | Installs for the whole machine, not just this project |

**nodemon** restarts the server when files change.

npm is the world's largest package registry and Node's default package manager. It gives you:

- **Project configuration**: `package.json` holds details, dependencies and scripts.
- **Dependency management**: install and update libraries.
- **Sharing**: anyone can rebuild your project with one `npm install`.
- **Automation**: custom scripts such as `npm run start`.

`npm init` asks questions; `npm init -y` accepts every default. `npm i express` is short for `npm install express`.

| | Global (`-g`) | Local (default) |
|---|---|---|
| Scope | Whole machine | This project only |
| Listed in `package.json` | No | Yes |
| Easy to reproduce | No | Yes, through `package-lock.json` |
| Example | `npm install -g nodemon` | `npm install express` |

Express must be installed **in each project folder**.

**Scripts.** `npm run <name>` runs the command in the `scripts` section.

```json
"scripts": {
  "start": "node server.js",
  "nodemon": "nodemon server.js"
}
```

`npm run nodemon` starts the server with nodemon. Type `rs` in that terminal to restart it by hand. Node 18 and later also has `node --watch server.js`, but it watches fewer files: a change to `package.json` does not restart it.

### An Express server

```js
const express = require("express");
const server = express();

server.get("/", (req, res) => {
  res.send("Hello from the server!");
});

server.listen(8000, "localhost", () => {
  console.log("Server running at http://localhost:8000/");
});
```

Express is a small framework over Node's `http` module. It adds routing, static files and middleware.

Think of Node as the **engine** and Express as the steering wheel, pedals and dashboard. Express gives you:

- clean routing such as `server.get("/route", handler)`
- built-in handling of JSON and form data
- **middleware**, small functions that add logging, login checks and more
- simpler responses and error handling

| | Built-in `http` | Express |
|---|---|---|
| What it is | Low-level module | A framework on top of it |
| Routing and static files | You write them yourself | Built in |
| Effort | More code | Less code |

`require("express")` returns a **function**. Calling it with `express()` creates the server object.

`server.listen(port, hostname, callback)` starts listening. The callback runs once the server is ready.

### Routing

A route is a **method** plus a **path** plus a **handler**.

```js
server.get("/about", (req, res) => res.send("About page"));
server.post("/", (req, res) => res.send("POST received"));
```

| Request side | Response side |
|---|---|
| `req.query` (URL query string) | `res.send()` |
| `req.body` (form body) | `res.redirect(url)` |
| `req.path` (URL path) | `res.status(code)` |

The same path can have one handler for GET and another for POST.

```js
server.get("/about", (req, res) => res.send("about"));  // exact path /about
server.get(/a/, (req, res) => res.send("/a/"));         // any path containing an "a"
```

A path can be a string or a regular expression. The handler receives `req` (what came in) and `res` (what you send back).

### Static files

```js
const path = require("path");
server.use(express.static(path.join(__dirname, "public")));
```

- `public/my-dog.html` is served at `/my-dog.html`. The folder name is **not** part of the URL.
- `public/images/dog.jpg` is served at `/images/dog.jpg`.
- `__dirname` is the folder of the current file, so it works wherever you start the server.
- `path.join` picks the right separator for the operating system.

The full form is `express.static(root, [options])`. `server.use("/", express.static(...))` mounts it at a path.

Joining paths by hand is fragile because the separator differs by system:

```js
express.static(__dirname + "/public");   // fine on macOS/Linux, usually fine on Windows
express.static(__dirname + "\\public");  // Windows only
express.static(path.join(__dirname, "public")); // correct everywhere
```

A plain `express.static("public")` is relative to **where you started Node**, so it breaks if you start the server from another folder.

### Splitting routes with express.Router

```js
// routes/about-route.js
const express = require("express");
const router = express.Router();
router.get("/", (req, res) => res.send("About page"));
module.exports = router;

// server.js
const aboutRoutes = require("./routes/about-route");
server.use("/about", aboutRoutes);
```

Paths inside a router are **added to** the path it is mounted on. Here `/` inside the router means `/about`.

## 7. Handling Form Data

### Reading GET data

```js
// /process-form?fullName=Alex
server.get("/process-form", (req, res) => {
  const fullName = req.query.fullName;
  res.send(`Hi ${fullName}. Welcome!`);
});
```

The key in `req.query` is the control's `name`.

### Reading POST data

```js
server.use(express.urlencoded({ extended: true }));

server.post("/process-form", (req, res) => {
  const color = req.body.color;
  res.send(`You have chosen ${color}`);
});
```

<div class="callout mistake">
Without `express.urlencoded()` set up **before** the route, `req.body` is `undefined` and reading `req.body.color` crashes.
</div>

The form's `method` must match the route: a `post` form needs `server.post`.

| | GET | POST |
|---|---|---|
| Safety | Less safe: data is in the URL | Safer: data is in the body |
| Typical use | Search, filter, retrieve | Submit forms, especially sensitive ones |

POST is not encryption. Anyone watching an unprotected connection can still read it. Use HTTPS.

### Redirecting

```js
server.get("/go", (req, res) => {
  res.redirect(req.query.target);
});
```

`res.redirect` tells the browser to request another URL.

### What the server receives

| Control | Left empty | Filled in |
|---|---|---|
| Text, textarea | `""` | a string |
| Drop-down with a blank first option | `""` | a string |
| Radio | key **missing** (`undefined`) | a string |
| Checkbox, one ticked | key missing | a **string** |
| Checkbox, several ticked | key missing | an **array** |

### Handling checkboxes safely

```js
server.post("/process-form", (req, res) => {
  const topics = req.body.topics;
  if (!topics) {
    res.send("You did not select any topics.");
  } else if (Array.isArray(topics)) {
    res.send(`Topics: ${topics.join(", ")}`);
  } else {
    res.send(`One topic: ${topics}`);
  }
});
```

Calling `topics.join()` directly crashes on none ticked and on exactly one ticked.

A shorter way that always gives an array:

```js
const picked = req.body.topics || [];
const list = Array.isArray(picked) ? picked : [picked];
```

### Validation on both sides

**Client-side** validation (`required`, `type="email"`, `min`) warns the user at once. It can be bypassed with developer tools or a hand-made request.

So the server must **always** check again.

```js
const missing = [];
if (!firstName) missing.push("First Name");
if (!gender) missing.push("Gender");

if (missing.length > 0) {
  res.send("Missing: " + missing.join(", "));
}
```

Collect every error, then report them together, instead of stopping at the first.

## 8. Template Literals & EJS

### Template literals

Backticks give strings that can span lines and hold expressions.

```js
const name = "Alice";
const msg = `Hello, ${name}! ${5 + 10}`; // Hello, Alice! 15
```

`${}` only works inside backticks, not inside quotes.

### One route or two

```js
server.get("/text-form", (req, res) => {
  const fullName = req.query.fullName;
  if (fullName === undefined) {
    res.send(`<form action="/text-form" method="get">
      <input type="text" name="fullName">
      <button type="submit">Send</button>
    </form>`);
  } else {
    res.send(`Hi ${fullName}.`);
  }
});
```

On the first visit there is no query string, so `fullName` is `undefined` and the form shows. An empty submission gives `""`, not `undefined`.

The other style uses one route to show the form and a second to process it.

The same path can have one handler for GET and another for POST:

```js
server.get("/register-course", (req, res) => { /* show the form */ });
server.post("/register-course", (req, res) => { /* process it */ });
```

### Setting up EJS

A **template engine** fills placeholders in an HTML file with data, so layout stays apart from logic.

```powershell
npm install ejs
```

```js
server.set("view engine", "ejs");
// templates live in ./views by default

server.get("/greet", (req, res) => {
  const age = 25;
  res.render("greeting", { name: "Alice", age });
});
```

`res.render("greeting", locals)` loads `views/greeting.ejs`. Each property of `locals` becomes a variable in the template.

Why a template engine: it is a **blueprint** with placeholders filled in at render time. It removes repeated HTML (**DRY**) and keeps logic away from presentation. Express also works with Pug and Handlebars. EJS is used here because it looks like ordinary HTML and lets you embed JavaScript.

```js
server.set("view engine", "ejs");
server.set("views", "./views");  // optional: ./views is the default
```

The full form is `res.render(view, [locals], [callback])`. `locals` is the data object. The optional callback `(err, html)` gives you the finished HTML before it is sent.

The data can have any shape:

```js
res.render("page", {
  name: "Alice", age: 25,                     // strings and numbers
  isAdmin: true,                              // a boolean
  users: ["Alice", "Bob"],                    // an array
  students: [{ name: "Jane", grade: "A" }],   // an array of objects
  user: { name: "Ann", email: "a@x.com" }     // a nested object
});
```

```html
<p>Hi <%= name %>, I am <%= age %> years old.</p>
<% users.forEach((u) => { %><li><%= u %></li><% }) %>
<p><%= user.name %> (<%= user.email %>)</p>
```

### EJS tags

| Tag | Does |
|---|---|
| `<% %>` | Runs JavaScript, prints nothing |
| `<%= %>` | Prints a value, **escaped** (safe) |
| `<%- %>` | Prints raw HTML, **unescaped** |
| `<%# %>` | Comment |
| `<%% %>` | Prints a literal `<%` |

```html
<% if (students.length === 0) { %>
  <p>No students.</p>
<% } else { %>
  <table>
    <% students.forEach((s) => { %>
      <tr>
        <td><%= s.name %></td>
        <td><%= s.grade %></td>
      </tr>
    <% }) %>
  </table>
<% } %>
```

### Cross-site scripting (XSS)

If user input is printed with `<%- %>`, a typed `<script>` tag **runs** in the visitor's browser. It could steal cookies, show a fake login form or redirect the user.

- User input: always `<%= %>`.
- HTML you wrote yourself on the server: `<%- %>` is acceptable.

| Case | Use |
|---|---|
| Text typed by a user | `<%= %>` (escaped) |
| Text with special characters such as `<`, `>`, `&` | `<%= %>`, which shows them as plain text |
| Trusted HTML you wrote, such as `<i>` or `<strong>` | `<%- %>` |
| CSS or JavaScript you inject yourself | `<%- %>` |

Example: with `<%= content %>` the text `<script>alert("Hacked!")</script>` is shown as plain text. With `<%- content %>` the alert **runs**.

### Keeping what the user typed

```html
<input type="text" name="fullName" value="<%= fullName %>">
<input type="checkbox" name="consent" <%= consent ? "checked" : "" %>>
<option value="DS" <%= course === "DS" ? "selected" : "" %>>Data Science</option>
<% if (error) { %><p><%= error %></p><% } %>
```

Pass every variable the template uses, even when it is empty. A variable that was never passed causes `ReferenceError`.

Several error messages can be joined into one string. To make `<br>` break the line, print it with `<%- %>`. That is safe only because **you** wrote the message and no user text is inside it.

```js
const errors = [];
if (!fullName) errors.push("Please enter your name.");
if (consent === undefined) errors.push("Please agree to T&C.");
res.render("consent-form", { fullName, consent, error: errors.join("<br>") });
```

`.trim()` the input first, so a name of only spaces counts as empty.

### Building a form from data

Data in an array or an object can generate the form and answer questions.

```js
const fruits = ["Apple", "Banana", "Cherry"];
const phoneBook = { Bob: "9123 4567", Amy: "8123 4567" };

server.get("/fruit-form", (req, res) => res.render("fruit-form", { fruits }));

server.post("/search-form", (req, res) => {
  const person = req.body.person;
  const message = phoneBook[person]
    ? `${person}'s phone number is ${phoneBook[person]}.`
    : `${person} is not in the phone book.`;
  res.render("search-form", { message, person });
});
```

```html
<% fruits.forEach((fruit) => { %>
  <input type="checkbox" name="products" value="<%= fruit %>"> <%= fruit %>
<% }) %>
```

An object is a lookup table: `phoneBook[person]` finds the value by key and is `undefined` if the key is missing.

## 9. Asynchronous JavaScript

### Synchronous and asynchronous

| | Synchronous | Asynchronous |
|---|---|---|
| Order | One line at a time | Starts a task and moves on |
| Blocking | Yes | No |
| Typical use | Small calculations | Files, network calls, databases, timers |

```js
console.log("Start");
setTimeout(() => console.log("Hello"), 0);
console.log("End");
// Start, End, Hello
```

Even with a delay of 0, the callback runs only after the current code finishes.

APIs that take time are made asynchronous: `setTimeout()`, `fetch()`, file access and database queries. Each returns its result **later**, so the program keeps running meanwhile.

### Callbacks and callback hell

Steps that must happen in order get nested inside each other.

```js
setTimeout(() => {
  console.log("Step 1");
  setTimeout(() => {
    console.log("Step 2");
  }, 2000);
}, 3000);
```

Deep nesting is called **callback hell**. Promises and async/await fix it.

A callback is not always asynchronous. It is a general pattern: a function passed in and called by another function. It runs at once in synchronous code and later in asynchronous code.

```js
function greet(name, printMessage) {
  printMessage(`Hello, ${name}!`);          // called immediately
}
function greetAsync(name, printMessage) {
  setTimeout(() => printMessage(`Hello, ${name}!`), 1000); // called after 1 s
}
```

Nesting is how you force order: without it, three `setTimeout` calls would just run on their own clocks and finish in order of their delays.

### Promises

A Promise stands for a result that will arrive later.

| State | Meaning | Handler |
|---|---|---|
| Pending | Still running | none yet |
| Fulfilled | Succeeded | `.then()` |
| Rejected | Failed | `.catch()` |

```js
fetch("https://api.adviceslip.com/advice")
  .then((response) => response.json())
  .then((data) => console.log(data.slip.advice))
  .catch((error) => console.error(error));
```

Think of ordering food and getting a **buzzer**. The buzzer is the Promise. You are free to do other things while you wait (the program is not blocked). When it goes off, you collect the food (`.then()`). If the kitchen fails, you get an apology (`.catch()`).

```js
const p = fetch("https://api.adviceslip.com/advice");
p.then((response) => console.log(response.status))
 .catch((error) => console.error(error));
```

### async and await

```js
async function fetchAdvice() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}

fetchAdvice().then((data) => console.log(data.slip.advice));
```

- `await` pauses **this function** until the Promise settles.
- `await` is used inside an `async` function.
- An `async` function **always returns a Promise**.
- `response.json()` is also asynchronous, so it needs its own `await`.

`async`/`await` is **syntactic sugar**: it makes asynchronous code look synchronous without adding any new ability. Two `await` lines run strictly one after the other, and a normal `try...catch` handles errors.

| | Callback | Promise | async/await |
|---|---|---|---|
| Introduced | Before ES6 | ES6 (2015) | ES8 (2017) |
| Style | Functions | Objects | Sugar over Promises |
| Errors | Manual `if`/`else` | `.catch()` | `try...catch` |
| Readability | Nested | Better | Cleanest |

### Calling an API from a route

```js
server.get("/", async (req, res) => {
  const list = [];
  try {
    for (let i = 0; i < 5; i++) {
      const response = await fetch("https://api.adviceslip.com/advice");
      const data = await response.json();
      list.push({ advice: data.slip.advice });
    }
    res.render("query-result", { list });
  } catch (error) {
    res.send("Could not fetch advice");
  }
});
```

Use a plain `for` loop when each `await` must finish before the next. `forEach` does not wait.

To search an API with the user's keyword, put it in the URL with a template literal:

```js
server.post("/advice-search", async (req, res) => {
  const keyword = req.body.keyword;
  const response = await fetch(`https://api.adviceslip.com/advice/search/${keyword}`);
  const data = await response.json();
  res.render("advice-result", { query: keyword, advice: data.slips });
});
```

## 10. Files & MVC

### Data persistence

Variables are lost when the server restarts. **Persistence** means the data survives: files, databases, cloud storage, or browser storage such as cookies.

| Storage | Used for |
|---|---|
| File system | Logs, config, cached results, uploads, small JSON files |
| Cloud storage | Large files such as images and video |
| Relational database (MySQL) | Structured data with relations |
| NoSQL database (MongoDB) | Flexible, schema-less data |
| Browser storage (cookies, localStorage) | Short-term data on the client |

This course covers the file system and MongoDB.

### Writing a file

```js
const fs = require("node:fs/promises");

async function save() {
  try {
    const data = { name: "Bob", age: 30 };
    await fs.writeFile("data.json", JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(error);
  }
}
```

| Method | Does |
|---|---|
| `fs.writeFile` | Creates the file, or **overwrites** it |
| `fs.readFile` | Reads it |
| `fs.appendFile` | Adds to the end |

`fs` has synchronous and asynchronous forms. Use the promise form with `await` so the server is never blocked.

```js
await fs.writeFile("data.txt", "Hi, I am Bob and I'm 30 years old!");
```

When a variable has the same name as the key, `{ name, age }` is shorthand for `{ name: name, age: age }`.

### Reading a file

```js
const raw = await fs.readFile("data.json", "utf-8");
const data = JSON.parse(raw);
```

- Without `"utf-8"` you get raw bytes (a Buffer), not a string.
- `JSON.parse` turns text into a value; `JSON.stringify` does the reverse.
- `JSON.parse("")` throws, so an empty file needs a check or should hold `[]`.

### Adding a record

To add to a JSON array: **read, change, write back**. Appending text to the file would break the JSON.

```js
const raw = await fs.readFile(filePath, "utf-8");
const posts = raw.trim() ? JSON.parse(raw) : [];
posts.push(newPost);
await fs.writeFile(filePath, JSON.stringify(posts, null, 2));
```

After a successful POST, **redirect** to the GET page that lists the records. The browser then shows fresh data and a refresh does not submit the form again.

```js
res.redirect("/blog-posts");
```

### Why split a project

Putting everything in `server.js` gets hard to read. Splitting gives **separation of concerns**, reuse and easier teamwork. The cost is more files and setup, which can be too much for a tiny app.

Benefits: **separation of concerns** (readable, testable, easier to debug), reusable code, a clear folder structure and teamwork on different parts.

Costs: more integration to manage as modules grow, overhead for a very small app, planning time up front, and a small load-time cost from many files. For medium and large projects the benefits win.

### MVC

| Folder | Job |
|---|---|
| `routes` | Match a URL and method to a controller function |
| `controllers` | The logic: read input, call the model, choose the view |
| `models` | Read and write the data |
| `views` | EJS templates that show it |
| `data` | The stored files |

A request flows: **route, controller, model, controller, view**.

### The four files together

```js
// server.js
server.use(express.urlencoded({ extended: true }));
server.set("view engine", "ejs");
server.use("/", require("./routes/blogs-routes"));

// routes/blogs-routes.js
router.get("/blog-posts", blogsController.showForm);
router.post("/blog-posts", blogsController.submitPost);

// models/blog-model.js
const filePath = "./data/blogs-data.json";
exports.getAllPosts = async () => {
  const raw = await fs.readFile(filePath, "utf-8");
  return raw.trim() ? JSON.parse(raw) : [];
};

// controllers/blogs-controller.js
const Blog = require("../models/blog-model");
exports.showForm = async (req, res) => {
  const posts = await Blog.getAllPosts();
  res.render("blog-form", { posts: posts.reverse() });
};
```

Pass the function itself to the route (`showForm`, with no brackets).

`require` paths are relative to the **current file**. File paths given to `fs` are relative to the **folder you start the server in**.

## 11. MongoDB & Mongoose

### What Mongoose is

**MongoDB** stores documents (objects) in collections. **Mongoose** is a library that gives them structure from Node.js: schemas, models, validation and easy queries.

| Term | Meaning |
|---|---|
| Collection | A group of documents, like a table |
| Document | One record |
| Schema | The blueprint: fields, types, rules |
| Model | The class built from a schema, used to query |

Mongoose is an **ODM** (Object Data Modelling) library. Instead of raw database queries it gives you schemas, models, built-in validation and middleware.

- A **model is a class**. An instance of it is a **document**, which is an object.
- Field types are SchemaTypes: `String`, `Number`, `Boolean`, `Date`, `ObjectId`, `Array`.
- Validators: `required`, `min`, `max`, `enum`, or your own function.
- Schemas can also define indexes, methods, statics and virtuals.

HTTP methods map to database actions: **POST** creates, **GET** reads, **PATCH** updates, **DELETE** deletes.

### Connecting, with secrets kept outside the code

```text
DB=mongodb+srv://<user>:<password>@<cluster>/week10?retryWrites=true&w=majority
```

That line goes in `config.env`. Environment variables keep secrets out of source code and let each setup use its own values.

```js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });

async function connectDB() {
  try {
    await mongoose.connect(process.env.DB);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

connectDB().then(startServer);
```

The server starts **after** the database connects.

Reading the connection string:

| Part | Meaning |
|---|---|
| `mongodb+srv://` | Connect to an Atlas cluster |
| `<user>:<password>` | Your database login. Avoid special characters in them. |
| `/week10` | The database name |
| `retryWrites=true` | Retry a failed write once after a network blip |
| `w=majority` | A write counts only when most replica-set members confirm it. With 3 members, 2 must confirm. |

**Environment variables** are values set outside the code, such as connection strings, API keys and ports. They let one codebase run in development, testing and production with different settings, and keep secrets out of version control. In Node you read them from `process.env`.

### Schema and model

```js
const bookSchema = new mongoose.Schema({
  title: { type: String, required: [true, "A book must have a title"] },
  isbn: { type: String, required: true, unique: true },
  rating: { type: Number, default: 3.0 },
  price: { type: Number, required: true }
});

const Book = mongoose.model("Book", bookSchema, "books");
```

- `required` rejects a missing value; the second item is the message.
- `default` fills a value that was not given.
- `unique` creates an index that refuses duplicates.
- The third argument of `model` names the collection.

### The model file

```js
exports.retrieveAll = () => Book.find();
exports.findByIsbn = (isbn) => Book.findOne({ isbn: isbn });
exports.addBook = (newBook) => Book.create(newBook);
exports.editBook = (isbn, rating, price) =>
  Book.updateOne({ isbn: isbn }, { rating: rating, price: price });
exports.deleteBook = (isbn) => Book.deleteOne({ isbn: isbn });
```

| CRUD | Method | Result |
|---|---|---|
| Create | `create(data)` | the new document |
| Read many | `find(filter)` | an **array**, empty if none |
| Read one | `findOne(filter)` | a document or **null** |
| Update | `updateOne(filter, changes)` | a summary with counts |
| Delete | `deleteOne(filter)` | `acknowledged`, `deletedCount` |

`updateOne(filter, changes)`: the first argument says **which** document (like a `WHERE` clause), the second says what to change. Use a unique field such as the ISBN as the filter.

Creating a book whose `unique` ISBN already exists makes `create` throw an error, so catch it and show a message such as "Error adding book".

### Using them in a controller

```js
exports.submitBook = async (req, res) => {
  const isbn = req.body.isbn;
  if (!isbn) return res.redirect("/search-book");
  try {
    const result = await Book.findByIsbn(isbn);
    res.render("search", { result });
  } catch (error) {
    console.error(error);
    res.send("Error reading database");
  }
};
```

Every database call needs `await`. Without it you pass a pending query, not the data, to the view.

### Edit and delete flow

1. A list page links to `/update-book?isbn=123`.
2. A GET handler reads `req.query.isbn`, finds the book and shows a filled form.
3. The form keeps the ISBN in a **hidden** input.
4. A POST handler reads `req.body` and calls the model.

Delete works the same way, with a confirm button. Never change data on a plain GET link.

## 12. Sessions, Authentication & Authorization

### HTTP is stateless

Each request is handled on its own: the server remembers nothing about earlier ones. This makes servers simpler, more reliable and easier to scale, but a login would be forgotten at once.

Statelessness gives:

- **Visibility**: a monitoring tool can understand any request on its own.
- **Reliability**: recovery is simple when no session data has to be rebuilt.
- **Scalability**: the server frees resources after each request, so it can serve more clients.

### How a session works

1. The server creates a session and stores data in it.
2. It sends the browser a **cookie** holding only the session ID.
3. The browser sends that cookie with every later request.
4. The server uses the ID to find the data.

The data stays **on the server**.

### express-session

```js
const session = require("express-session");

server.use(session({
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: false
}));

server.get("/stats", (req, res) => {
  req.session.visits = req.session.visits + 1 || 1;
  res.send("Visits: " + req.session.visits);
});
```

| Option | Meaning |
|---|---|
| `secret` | Signs the cookie so it cannot be tampered with. Required. |
| `resave: false` | Do not save a session that did not change |
| `saveUninitialized: false` | Do not store a new session until something is put in it |

On the first visit `undefined + 1` is `NaN`, which counts as false, so `|| 1` gives 1.

To end a session:

```js
req.session.destroy(() => res.redirect("/login"));
```

Express has no built-in sessions, which is why you install `express-session`.

Both `resave` and `saveUninitialized` default to `true`. Setting them to `false` avoids needless writes and saves storage, and suits login sessions.

Use a long, random, unpredictable `secret`, kept in an environment variable.

To log a user out from the **browser side**, delete the site's cookies in the browser settings. From the **server side**, call `req.session.destroy()`.

### Authentication and authorization

| | Authentication | Authorization |
|---|---|---|
| Question | Who are you? | What may you do? |
| Example | Logging in | Only admins see the admin page |

**Analogy:** authentication is showing your ID card at the building entrance. Authorization is which rooms inside your card lets you open.

A session holds the login, so a user stays logged in across requests: `req.session.user = { id, username, role }`. A route checks for that object to protect itself.

### Hashing passwords

Never store a password as typed. A **hash** is a one-way, fixed-length fingerprint: it cannot be turned back.

```js
const bcrypt = require("bcrypt");

const hashed = await bcrypt.hash(req.body.password, 10);
const match = await bcrypt.compare(typedPassword, hashed);
```

`10` is the cost: higher is slower to attack. bcrypt adds a random **salt**, so hashing the same password twice gives different strings. That is why you check with `compare`, never with `===`.

A hash is **one-way** and fixed-length. The same input always gives the same hash for a plain hash function. bcrypt is deliberately slow to make brute-force guessing costly, and it adds a salt so equal passwords still get different hashes. Prefer modern algorithms such as bcrypt or Argon2.

Plain-text passwords are dangerous: after any breach, an attacker can read and reuse every password.

### Register and log in

```js
exports.loginPost = async (req, res) => {
  try {
    const user = await User.findUser(req.body.username);
    if (!user) return res.redirect("/login");

    const match = await bcrypt.compare(req.body.password, user.password);
    if (!match) return res.redirect("/login");

    req.session.user = { id: user._id, username: user.username, role: user.role };
    res.redirect(user.role === "admin" ? "/admin-profile" : "/profile");
  } catch (err) {
    console.error(err);
    res.redirect("/login");
  }
};
```

Registration hashes the password before saving. Keep the password out of the session.

`return` stops the function, so a second response is never sent.

### Middleware for authorization

Middleware runs between the request and the handler. It can respond, or call `next()` to continue.

```js
exports.isLoggedIn = (req, res, next) => {
  if (!req.session.user) return res.redirect("/login");
  next();
};

exports.isAdmin = (req, res, next) => {
  if (!req.session.user) return res.redirect("/login");
  if (req.session.user.role !== "admin") return res.redirect("/profile");
  next();
};
```

```js
router.get("/profile", auth.isLoggedIn, users.profile);
router.get("/admin-profile", auth.isAdmin, users.adminProfile);
```

The check is written once and controllers stay clean.

Middleware is a function that runs during the request-response cycle. It can change `req` and `res`, run logic, or stop the request. For authorization it gives you reusable code, clean routes and controllers, **one** place for access rules, and role checks such as admin or instructor.

### Security habits

- Use a long random session secret and keep it in `config.env`.
- List `config.env` in `.gitignore` so it is never published.
- Never store plain-text passwords.
- Use HTTPS in production.

- Rotate the session secret from time to time.
- Prefer built-in tools over extra third-party packages when they do the job.
- Check `.gitignore` really excludes `config.env`.
- In production run HTTPS, redirect all HTTP traffic to it, and renew certificates and update TLS settings regularly.
