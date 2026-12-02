// "Why it works this way": plain explanations of the theory behind thin topics, beyond what the slides say. Re-runnable.
import { code, ul, tbl, co, c, start } from './ex-lib.mjs';
const { add, done } = start('why');
const H = (t) => `<h3>${t}</h3>`;

// ---------- HTML and JavaScript ----------
add('n5', H('Why it works this way') + ul([
  `The browser reads your file as plain text and builds a <strong>tree</strong>: ${c('<ul>')} is the parent, each ${c('<li>')} inside it is a child. Closing tags tell it where a branch ends.`,
  `<strong>Attributes</strong> are extra settings on one element: ${c('href')} says where a link goes, ${c('class')} and ${c('id')} give CSS and JavaScript a handle to find it.`,
  `CSS and JavaScript never touch your text file. They work on the tree in memory, which is why changing the DOM changes the page instantly.`,
]));

add('n8', H('Why it works this way') + ul([
  `${c('charset="UTF-8"')} tells the browser <strong>how to turn the file's bytes into characters</strong>. Without it, symbols and non-English letters can show as garbage.`,
  `${c('viewport')}: phones pretend to be about 980px wide so old desktop sites fit. This tag says "use the real device width", so ${c('@media')} queries and Bootstrap breakpoints see the true phone size.`,
  `${c('description')} is not shown on the page. Search engines may show it under the title in results.`,
]));

add('n11', H('Why it works this way') + ul([
  `The browser reads the HTML <strong>from top to bottom</strong> and runs a script the moment it meets it.`,
  `A script in ${c('<head>')} runs before the body exists, so ${c('document.getElementById("x")')} returns <strong>null</strong> and the next line crashes.`,
  `A script at the bottom of ${c('<body>')} runs after the elements above it are built, so they can be found.`,
  `Alternatives that also work: ${c('<script defer>')} (wait until the page is parsed) or code inside a ${c('DOMContentLoaded')} listener. Vue projects load their script as a module, which is deferred automatically.`,
]));

add('n10', H('Why it works this way') + ul([
  `JavaScript is <strong>case-sensitive</strong>: ${c('firstName')} and ${c('FirstName')} are two different names, so be consistent.`,
  `A hyphen cannot be used in a JavaScript name because ${c('first-name')} reads as <em>first minus name</em>. That is why JavaScript uses camelCase, while CSS classes and HTML attributes use hyphens (${c('font-size')}, ${c('data-id')}).`,
  `Components use PascalCase so you can tell ${c('<ProductCard />')} (yours) from ${c('<div>')} (HTML) at a glance.`,
]));

add('n12', H('Why it works this way') + ul([
  `An <strong>event</strong> is the browser saying "something happened" (a click, a key, a page load). A <strong>handler</strong> is the function you want run when it does.`,
  `You do not call the handler yourself. You register it and the browser calls it. In ${c('onclick="save()"')} the brackets are there because you are writing the call that will run later.`,
  `Vue's ${c('@click="save"')} is the same idea in a tidier syntax: Vue registers the listener for you and removes it when the component goes away.`,
]));

add('n14', H('Why it works this way') + ul([
  `An API is a <strong>menu</strong>: you ask for something in a fixed format (a URL, sometimes a body), and the server replies with data, normally as JSON. You do not need to know how the kitchen works.`,
  `Your page asks with an HTTP request and the answer comes back <strong>later</strong>, which is why API code is asynchronous (${c('await')} in the Axios topics).`,
  `A key is a password for your app, not for the user. If it sits in public code, anyone can use it and you take the blame (or the bill).`,
]));

// ---------- CSS ----------
add('n15', H('Why it works this way') + ul([
  `"Cascading" means many rules can apply to one element and the browser must <strong>pick winners</strong>. It checks, in order: importance, how specific the selector is, then which rule came last.`,
  `Separating content (HTML) from looks (CSS) means one change in one file restyles every page that links it.`,
]));

add('n17', H('Why it works this way') + ul([
  `A rule is a <strong>selector</strong> (what to style) plus <strong>declarations</strong> (what to change), written as ${c('property: value;')}.`,
  `The semicolon is the separator. Forget it and the browser reads two lines as one long invalid value, so it <strong>drops both</strong> declarations without any error message.`,
  `When a style does nothing, check for a missing semicolon, a misspelt property or an unclosed brace in the rule above it.`,
]));

add('n21', H('Why it works this way') + ul([
  `<strong>em</strong> follows the <em>parent's</em> font size, so nested ems multiply: 1.5em inside 1.5em is 2.25 times the base. <strong>rem</strong> always follows the root (${c('html')}) size, so it never compounds.`,
  `${c('%')} is a share of the parent. ${c('vw')} and ${c('vh')} are a share of the browser window, so ${c('100vh')} is a full-screen height.`,
  `Use ${c('px')} for fixed details (borders, shadows), ${c('rem')} for text and spacing that should scale if the user enlarges their font.`,
]));

add('n27', H('Why it works this way') + ul([
  `${c('a:link')}, ${c('a:visited')}, ${c('a:hover')} and ${c('a:active')} have the <strong>same specificity</strong>, so the one written <strong>last</strong> wins when several apply.`,
  `A link you are hovering can also be visited. If ${c(':visited')} came after ${c(':hover')}, the visited colour would win and the hover effect would never show on visited links. Hence <strong>L-V-H-A</strong>.`,
]));

add('n28', H('Why it works this way') + ul([
  `${c('input')} alone matches every text box, checkbox and button. ${c('input[type=text]')} adds a condition on an attribute so you style only the kind you mean.`,
  `${c(':focus')} shows which field the user is typing in. If you remove the default outline, give the field another clear focus style, or keyboard users lose their place.`,
]));

add('n32', H('Why it works this way') + ul([
  `<strong>Mobile-first</strong>: write the simple one-column style for phones with no media query, then use ${c('@media (min-width: ...)')} to add changes as the screen gets wider.`,
  `Why that order: phones (the smallest, slowest devices) read the least CSS, and each query only <em>adds</em> to what is already there instead of undoing it.`,
  `${c('max-width: 100%')} on images stops them being wider than their container, which is the most common cause of sideways scrolling on phones.`,
]));

add('n33', H('Why it works this way') + tbl(['Feature', 'What triggers it', 'Use it for'], [
  ['Custom property ' + c('--brand'), 'you read it with ' + c('var(--brand)'), 'one colour or size defined once and reused everywhere; change it in one place'],
  ['Transition', 'a property <strong>changes</strong> (usually on ' + c(':hover') + ')', 'a smooth A to B between two states'],
  ['Animation', 'runs by itself when applied', 'several steps with ' + c('@keyframes') + ', or something that repeats'],
]) + ul([
  `Custom properties are <strong>inherited</strong>: declare them on ${c(':root')} to make them available to the whole page, or on one element to change them only inside it.`,
  `A transition goes on the <strong>normal</strong> state, not the hover state, so it animates both entering and leaving.`,
]));

add('n34', H('Why it works this way') + ul([
  `A <strong>pseudo-class</strong> (one colon) picks an element that is in a certain <em>state or position</em>: hovered, first child, invalid. The element is real.`,
  `A <strong>pseudo-element</strong> (two colons) styles or creates a <em>part</em> that is not in your HTML, such as ${c('::before')}.`,
  `${c('::before')} and ${c('::after')} show nothing unless you set ${c('content')}, even an empty ${c('content: ""')}.`,
]));

add('n44', H('Why it works this way') + ul([
  `Bootstrap's own CSS is written with variables (${c('--bs-primary')}), so changing the variable restyles every component that uses it.`,
  `If you override with your own rule instead, it must load <strong>after</strong> Bootstrap or be at least as specific, otherwise Bootstrap's rule wins.`,
]));

add('n36', H('Why it works this way') + ul([
  `The grid has <strong>12 columns</strong> because 12 divides evenly into halves, thirds, quarters and sixths.`,
  `Each row's column numbers should add up to 12. More than 12 wraps onto a new line.`,
  `${c('col-md-6')} means "6 of 12 columns from the medium breakpoint upwards". Below it, the column stacks at full width, so one set of classes gives a phone layout and a desktop layout.`,
]));

// ---------- Vue routing, testing ----------
add('w11g', H('Why it works this way') + ul([
  `One route with a parameter, ${c('/products/:id')}, serves every product. The <strong>component is reused</strong> and only ${c('id')} changes.`,
  `The id comes out of the <strong>URL text</strong>, so it is always a string. Compare ${c('Number(route.params.id)')} with your numeric ids.`,
  `${c('useRoute()')} is reactive. If the URL changes to another product while the same component stays on screen, values that depend on it update.`,
]));

add('w11h', H('Why it works this way') + ul([
  `A <strong>redirect</strong> is a rule in the route table: "whenever the URL is this, go there instead". It runs every time that URL is requested.`,
  `${c('router.push')} is a <strong>decision made in code</strong> at that moment, for example after a successful login. It needs ${c('useRouter()')}.`,
  `${c('push')} adds to the browser history so Back works. ${c('replace')} swaps the current entry instead.`,
]));

add('w10e', H('Why it works this way') + ul([
  `Most tests follow <strong>Arrange, Act, Assert</strong>: set up the inputs, call the thing under test, check the result.`,
  `Keep one idea per test. When it fails, the test name should tell you what broke without reading the code.`,
  `A test that cannot fail is useless. If you are unsure, change the expected value and check that it goes red.`,
]));

add('w10i', H('Why it works this way') + ul([
  `Bugs cluster at <strong>boundaries</strong> because of off-by-one mistakes: writing ${c('>')} where ${c('>=')} was meant. A rule "A from 80" breaks only at exactly 80, so 50 and 95 would never catch it.`,
  `For each rule, test a value just <strong>below</strong>, <strong>on</strong> and just <strong>above</strong> the boundary.`,
  `Then add one <strong>invalid</strong> input to see what the code does when it gets rubbish.`,
]));

done();
