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

### Running JavaScript

JavaScript makes pages interactive. It runs in the browser, and with **Node.js** it also runs on a server.

```html
<script>
  console.log("Hello");
</script>
```

Debug with `console.log()`, the browser console (right-click, Inspect, Console) and breakpoints in the Sources tab.

Semicolons are usually inserted for you, but write them: a line starting with `[` can be glued to the line above.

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

### Array methods that take a function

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

### Modules: why and which kind

A **module** is a file whose code can be reused elsewhere. It makes code easier to read and maintain, and keeps names out of the global scope.

| | ES Modules | CommonJS |
|---|---|---|
| Export | `export`, `export default` | `module.exports`, `exports.x` |
| Import | `import ... from` | `require()` |
| Used in | Browsers | Node.js (default) |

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

## 6. Node, npm & Express Routing

### Node.js

Node.js runs JavaScript **outside the browser**, on Google's V8 engine. One language then serves both front end and back end.

```powershell
node server.js
```

The server keeps running until you press Ctrl + C. `http://localhost:8000` is your own machine on port 8000.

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

### Static files

```js
const path = require("path");
server.use(express.static(path.join(__dirname, "public")));
```

- `public/my-dog.html` is served at `/my-dog.html`. The folder name is **not** part of the URL.
- `public/images/dog.jpg` is served at `/images/dog.jpg`.
- `__dirname` is the folder of the current file, so it works wherever you start the server.
- `path.join` picks the right separator for the operating system.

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

### Keeping what the user typed

```html
<input type="text" name="fullName" value="<%= fullName %>">
<input type="checkbox" name="consent" <%= consent ? "checked" : "" %>>
<option value="DS" <%= course === "DS" ? "selected" : "" %>>Data Science</option>
<% if (error) { %><p><%= error %></p><% } %>
```

Pass every variable the template uses, even when it is empty. A variable that was never passed causes `ReferenceError`.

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

## 10. Files & MVC

### Data persistence

Variables are lost when the server restarts. **Persistence** means the data survives: files, databases, cloud storage, or browser storage such as cookies.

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

### Why split a project

Putting everything in `server.js` gets hard to read. Splitting gives **separation of concerns**, reuse and easier teamwork. The cost is more files and setup, which can be too much for a tiny app.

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

### Authentication and authorization

| | Authentication | Authorization |
|---|---|---|
| Question | Who are you? | What may you do? |
| Example | Logging in | Only admins see the admin page |

### Hashing passwords

Never store a password as typed. A **hash** is a one-way, fixed-length fingerprint: it cannot be turned back.

```js
const bcrypt = require("bcrypt");

const hashed = await bcrypt.hash(req.body.password, 10);
const match = await bcrypt.compare(typedPassword, hashed);
```

`10` is the cost: higher is slower to attack. bcrypt adds a random **salt**, so hashing the same password twice gives different strings. That is why you check with `compare`, never with `===`.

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

### Security habits

- Use a long random session secret and keep it in `config.env`.
- List `config.env` in `.gitignore` so it is never published.
- Never store plain-text passwords.
- Use HTTPS in production.
