// IS113 Code Archive context, condensed from the lecture slides.
// CTX[week].example[n-1] = [slide page, what it shows]; CTX[week].exercise[n] = [slide page, task, ...requirements]
const c = (s) => `<code>${s}</code>`;

export const CTX = {
  1: {
    example: [
      [8, `The skeleton of a page (doctype, ${c('head')}, ${c('body')}), then headings, paragraphs, text formatting and ordered / unordered lists.`],
      [12, `A hyperlink with ${c('&lt;a href&gt;')} and an image with ${c('&lt;img&gt;')}, using ${c('src')}, ${c('alt')}, ${c('width')} and ${c('height')}.`],
      [13, `How a link path is resolved from the folder the server runs in: ${c('./')} is the current folder, ${c('../')} the parent and ${c('/')} the root.`],
      [17, `A link to ${c('#bottom-section')} jumps to the element with that ${c('id')} on the same page.`],
      [19, `Tables with rows, header cells and data cells, plus a caption.`],
      [23, `One page per form control: text, email, password, hidden, textarea, radio, checkbox and drop-down.`],
    ],
    exercise: {
      1: [10, `Complete ${c('ex1.html')} so it shows the heading and paragraph in the slide's screenshot.`, `Use ${c('&lt;h2&gt;')} and ${c('&lt;p&gt;')}.`],
      2: [11, `Complete ${c('ex2.html')} to match the slide's screenshot.`, `Use ${c('&lt;h2&gt;')}, ${c('&lt;p&gt;')} and ${c('&lt;strong&gt;')}.`],
      3: [18, `Complete ${c('ex3.html')} using images, links, paragraphs and line breaks.`, 'Set both dog images to 200 by 200.', "Clicking the link “Cotton” jumps to Cotton's Name field."],
      4: [21, `Complete ${c('ex4.html')} with your academic timetable.`, `Use the ${c('border')} attribute of the table.`, `Explore ${c('colspan')} and ${c('rowspan')}.`],
      5: [29, `Complete a New User Registration Form in ${c('ex5.html')}.`, 'Inputs: first name, last name, email and password.', 'Radio buttons for gender (female, male).', 'Checkboxes for game interests: Mobile Games, PC Games, PlayStation, Xbox.'],
      6: [30, `Complete a customer feedback form in ${c('ex6.html')}.`, 'Text inputs for title and name.', 'A drop-down for the feedback type: Inquiries, Feedback, Suggestions.', 'A text area for the comments.'],
    },
  },
  2: {
    exercise: {
      1: [22, 'An array and an object are each assigned to a second variable, then the originals are changed.', `Complete the TODO in ${c('ex1.html')}.`, `Say what ${c('newPerson.firstName')} and ${c('newCars[0]')} hold, and why: objects and arrays are assigned by reference.`],
      2: [32, `Use ${c('ex2.html')} to evaluate mixed number, string and boolean expressions and comparisons.`, 'Check whether each result is what you expected.'],
      3: [34, `Given ${c('ex3.html')}, implement a simple calculator.`, 'The solution asks for two numbers with prompts and adds them.', 'Input that is not a number gets an alert instead.'],
      4: [39, `Complete ${c('ex4.html')}: loop through an array to find the person called “The Chosen One”.`, 'Print their name and age to the console.'],
      5: [46, `In ${c('ex5.html')}, check whether the user's string is a palindrome (reads the same both ways).`, '“Race Car” and “Anna” are; “Apple Pie” and “John” are not.', 'Ignore spaces.'],
      6: [58, `In ${c('ex6.html')}, define ${c('apply(f, arr)')}, which works much like ${c('forEach')}.`, 'It applies the function to every element, one by one.', 'It returns the results as a new array.'],
    },
  },
  3: {
    exercise: {
      7: [12, 'Named exports with ' + c('module.exports') + '.', `In ${c('mathUtils.js')}, write ${c('add(x, y)')} and ${c('multiply(x, y)')} and export both by name.`, `In ${c('app.js')}, import them with destructuring.`],
      8: [13, 'A single main export.', `In ${c('logger.js')}, write ${c('log(message)')} and ${c('warn(message)')}.`, `Export ${c('log')} as the main export and also expose ${c('warn')}.`],
      9: [14, 'Aliasing and whole-module import.', `In ${c('shapes.js')}, export ${c('areaCircle')} (PI = 3.14), ${c('areaSquare')} and ${c('areaTriangle')}.`, `In ${c('app.js')}, import ${c('areaCircle')} renamed to ${c('circleArea')}, and also import the whole module.`, 'Expected: about 28.26, 16 and 6.'],
      10: [16, 'Compose several modules.', `${c('math.js')} exports ${c('add')} and ${c('subtract')}; ${c('constants.js')} and ${c('formatter.js')} supply the constants and the formatting.`, `In ${c('index.js')}, compute ${c('add(PI, E)')}, format it and log it (${c('Result: 5.14')}).`],
    },
  },
  4: {
    example: [
      [4, `A bare Node ${c('http')} server that answers ${c('GET /')} with plain text. Start it with ${c('node server.js')}; stop it with Ctrl + C.`],
      [8, `${c('npm init')} creates ${c('package.json')}; ${c('npm install express')} adds a package; the ${c('scripts')} section is run with ${c('npm run')}.`],
      [16, 'The same server written with Express.'],
      [22, `${c('express.static')} serves files from a ${c('public')} folder, with the path built by ${c('path.join')}.`],
      [28, `Basic routing: one ${c('server.get()')} handler per path (${c('/')} and ${c('/about')}).`],
      [31, `${c('express.Router()')} moves each group of routes into its own file under ${c('routes/')}.`],
      [39, `A text input sent with GET. The server reads it from ${c('req.query')} and greets the user.`],
      [43, `Radio buttons sent with POST. ${c('express.urlencoded()')} is needed or ${c('req.body')} is undefined.`],
      [47, `A drop-down of websites; the server answers with ${c('res.redirect()')} to the chosen one.`],
      [57, 'Checkboxes with validation: choosing nothing or only one topic needs special handling on the server.'],
    ],
    exercise: {
      1: [13, 'Install nodemon, which restarts the server whenever a file changes.', `Initialise the project with ${c('npm init')}.`, `Install it globally: ${c('npm install -g nodemon')}.`, `Add a ${c('nodemon server.js')} script to ${c('package.json')} and start it with ${c('npm run nodemon')}.`],
      2: [35, 'A small cafe site with basic routing.', `Serve ${c('public/menu.html')}: a short menu with the links “Back to Home” and “About”.`, `${c('GET /')} replies “Welcome to our Cafe!”.`, `${c('GET /about')} replies “We serve delicious food and drinks.”.`],
      3: [52, 'A registration form with several inputs.', `Serve ${c('public/register-form.html')}: first name, last name, gender (Female / Male radios) and a Register button.`, `POST to ${c('/process-form')}, parsed with ${c('express.urlencoded')}.`, 'Reply with “Ms.” or “Mr.” plus the first name.'],
      4: [64, 'Add server-side validation to Exercise 3.', 'Check first name, last name and gender.', 'If any are missing, name all of them in the reply, not just the first.', 'If all are present, reply as in Exercise 3.'],
    },
  },
  5: {
    example: [
      [6, `A name form built with a template literal: one GET route shows the form, another processes it.`],
      [8, 'The same app with the form and the result handled on one GET route.'],
      [26, `The form rendered by EJS: ${c('server.set')} chooses the view engine and ${c('res.render')} passes values to the view.`],
      [31, 'A name field and a consent checkbox, validated on the server, with error messages and results shown by EJS.'],
      [42, `Checkboxes generated from a hard-coded array with ${c('forEach')}.`],
      [45, 'A phone book search: the typed name is looked up in a hard-coded object.'],
    ],
    exercise: {
      1: [11, 'A course registration form made only with template literals.', 'Drop-down “Select a Course”: default “--Please select--”, then Web Development, Data Science, Cybersecurity.', `${c('GET /register-course')} shows the form; ${c('POST /register-course')} handles it.`, 'Show “You have successfully registered for &lt;course&gt;!”, or an error if none was chosen.'],
      2: [39, 'Rebuild Exercise 1 with EJS.', 'Add “Course Type” radios: Full Time and Part Time, no default.', `Put the view in ${c('views/register-form.ejs')}.`, 'Show a confirmation when both are chosen, otherwise the matching error under the form.', 'Keep the earlier choices when validation fails.'],
      3: [50, 'A country to capital lookup tool.', 'Generate the country checkboxes from an array, five per line.', `POST to ${c('/country-form')} and look each capital up in an object.`, 'Show a table of countries and capitals, or “No country selected.”.'],
    },
  },
  9: {
    example: [
      [14, 'Search advice by keyword: the server fetches JSON from an external API and lists the matches.'],
      [26, 'A name and age form whose data is written to a JSON file.'],
      [28, 'Pick a category and press Filter: the server reads a JSON file and shows the matching entries.'],
      [37, 'Example 3 refactored into MVC: routes, controller, model and view in separate folders.'],
    ],
    exercise: {
      1: [18, 'Five API requests shown in a table.', `Use ${c('async')} / ${c('await')} in a ${c('for')} loop to call ${c('https://api.adviceslip.com/advice')} five times.`, `Render ${c('views/query-result.ejs')} with the heading “Random Advice Table (5 Requests)” and columns No. and Advice.`, 'A refresh shows five new entries.'],
      2: [31, 'A blog that reads from and writes to a file.', 'A “My Blog” page with Title, Content and Post, then the list of posts (or “No post yet.”).', 'Newest post first; if either field is empty, add nothing (no error message needed).', 'Store posts in a JSON file, read and written asynchronously.'],
      3: [48, 'Refactor the blog from Exercise 2 into MVC, with the same behaviour.', `Folders: ${c('controllers')}, ${c('data')}, ${c('models')}, ${c('routes')}, ${c('views')}.`, `Routes: ${c('GET /blog-posts')} calls ${c('showForm')}; ${c('POST /blog-posts')} calls ${c('submitPost')}.`, 'Only the model reads and writes the JSON file.'],
    },
  },
  10: {
    example: [
      [6, `Create an Atlas database and a book schema, then connect with Mongoose using the string in ${c('config.env')}.`],
      [28, `Read every book: the model's ${c('retrieveAll')}, the route, the controller and an EJS view at ${c('/book-list')}.`],
    ],
    exercise: {
      1: [36, 'Search for a book by ISBN.', `The page renders ${c('search.ejs')}, where the user types an ISBN and presses Find.`, 'Show the book details, or “Book not found”.', 'An empty box just reloads the page.'],
      2: [43, 'Create a book from user input.', `${c('/add-book')} renders ${c('add-book.ejs')}.`, 'On success show the new book.', 'On failure or a duplicate ISBN show “Error creating book”.', 'If nothing is entered show “All fields are required”.'],
      3: [49, "Update a book's rating and price.", `${c('/edit-books')} lists the books, each with an edit link to ${c('/update-book?isbn=...')}.`, 'That page shows the book for editing.', 'Submitting updates the database and shows a success message.'],
      4: [55, 'Delete a book by ISBN.', `Add a Delete link to ${c('/delete-book?isbn=...')}.`, 'That page shows the book and asks for confirmation.', 'Confirming deletes the document and shows a success message.'],
    },
  },
  11: {
    example: [
      [7, `A page visit counter kept in ${c('req.session')}.`],
      [12, `${c('req.session.destroy()')} deletes the session on the server (the Reset link).`],
      [15, 'Recap: save a message from a form into MongoDB.'],
      [24, 'Check whether a value already exists in the session, the basis for authorization later.'],
      [31, `Middleware such as ${c('isLoggedIn')} protects routes, so controllers no longer repeat the checks.`],
      [38, `Hash a typed message with ${c('bcrypt')} and compare it with the hash.`],
    ],
    exercise: {
      1: [10, 'A page visit counter.', `Set the database string and session secret in ${c('config.env')}.`, `Initialise ${c('express-session')} with the secret.`, `${c('/stats')} shows the visit count, which rises on every refresh.`],
      2: [19, 'User registration.', `${c('/register')} shows the form.`, 'Save the new user to MongoDB.', `Success redirects to ${c('/login')}; failure back to ${c('/register')}.`],
      3: [22, 'User login (authentication).', 'Find the user by username and compare the password.', `On a match, store the id, username and role in the session and redirect to ${c('/profile')}.`, `Otherwise redirect back to ${c('/login')}.`],
      4: [27, 'Protect the user profile (authorization).', `${c('/profile')} renders only when there is a user in the session.`, `Otherwise redirect to ${c('/login')}.`],
      5: [29, 'Send admins to their own page.', 'After login, admins go to the admin page and other users to the profile page.', `The admin page redirects visitors who are not logged in to ${c('/login')}, and non-admins to ${c('/profile')}.`],
      6: [35, 'Logout.', 'Clicking logout on the profile page destroys the session.', `Redirect to ${c('/login')}.`],
      7: [40, 'Hash the passwords with bcrypt.', 'Store the hash at registration.', 'Compare the typed password with the hash at login.', 'Users created before this change can no longer log in.'],
    },
  },
};
