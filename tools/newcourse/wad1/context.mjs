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
      1: [10, `Complete ${c('ex1.html')} so the page shows a heading, a paragraph and a bulleted list of goals.`, `A level-2 heading: “Goals for the Year”.`, `A paragraph: “These are my goals for the year.”`, `A bulleted list: Pass IS113, Pass IS112, Pass Other Courses.`],
      2: [11, `Complete ${c('ex2.html')} so the goals page has one bold goal with a numbered list under it.`, `Keep the heading “Goals for the Year”, the paragraph and the bulleted list of three goals.`, `Make “Pass IS113” bold.`, `Under it, number three sub-goals: Pass Lab Test, Pass Examination, Complete Project.`],
      3: [18, `Complete ${c('ex3.html')} to build a “Pet Adoption Drive Updates” page for two dogs, Max and Cotton.`, `Show the title, the month and a “Dogs for Adoption” line with a link for each dog.`, `Show each dog’s photo at 200 by 200, then its name, breed and age.`, `Clicking a dog’s link jumps to that dog’s Name line.`],
      4: [21, `Complete ${c('ex4.html')} so the page shows your academic timetable as a table.`, `Days go down the side and time slots across the top.`, `Show the borders with the ${c('border')} attribute.`, `Try ${c('colspan')} and ${c('rowspan')} to merge cells.`],
      5: [29, `Complete ${c('ex5.html')} to build a New User Registration form.`, `Inputs for first name, last name, email and password.`, `Radio buttons for gender: Female, Male.`, `Checkboxes for game interests: Mobile Games, PC Games, PlayStation, Xbox.`, `A Submit button.`],
      6: [30, `Complete ${c('ex6.html')} to build a Customer Feedback form.`, `Text inputs for title and name.`, `A drop-down for the type: Inquiries, Feedback, Suggestions.`, `A text area for comments and a Submit button.`],
    },
  },
  2: {
    exercise: {
      1: [22, `Complete the TODO in ${c('ex1.html')} and answer: after the changes, what are the values of ${c('newPerson.firstName')} and ${c('newCars[0]')}?`, `The code copies an array to ${c('newCars')} and an object to ${c('newPerson')}.`, `It then changes ${c('person.firstName')} and ${c('cars[0]')} through the original names.`],
      2: [32, `Use ${c('ex2.html')} to evaluate each expression below and check whether the result is what you expected.`, `${c('5 + "34"')}, ${c('5 - "4"')}, ${c('10 % 5')}, ${c('5 % 10')}`, `${c('"Java" + "Script"')}, ${c('" " + " "')}, ${c('" " + 0')}`, `${c('true + true')}, ${c('true + false')}, ${c('false + true')}, ${c('false - true')}`, `${c('3 - 4')}, ${c('"Bob" - "bill"')}`, `${c('5 >= 1')}, ${c('4 <= 1')}, ${c('1 != 1')}, ${c('true != true')}`, `${c('"A" > "B"')}, ${c('"B" < "C"')}, ${c('"a" > "A"')}, ${c('"b" < "A"')}`],
      3: [34, `In ${c('ex3.html')}, write a calculator that asks the user for two numbers and shows their sum.`, `Ask for each number with ${c('prompt()')}.`, `If either entry is not a number, alert the user to provide numbers only.`, `Otherwise alert the sum.`],
      4: [39, `Complete ${c('ex4.html')}: loop through the array of people, find “The Chosen One” and print their name and age to the console.`],
      5: [46, `Complete ${c('ex5.html')} to check whether a string typed by the user is a palindrome (reads the same both ways).`, `Ignore spaces.`, `“Race Car” and “Anna” are palindromes; “Apple Pie” and “John” are not.`],
      6: [58, `In ${c('ex6.html')}, define a function ${c('apply(f, arr)')} that applies ${c('f')} to every element of ${c('arr')} and returns the results as a new array.`, `It works much like ${c('forEach')}, but returns something.`, `Example: with a doubling function, ${c('[1, 2, 3]')} gives ${c('[2, 4, 6]')}.`],
    },
  },
  3: {
    exercise: {
      7: [12, `Write two maths functions in one module and use them in another, through named exports.`, `In ${c('mathUtils.js')}, write ${c('add(x, y)')} and ${c('multiply(x, y)')} and export both by name.`, `In ${c('app.js')}, import them with destructuring.`],
      8: [13, `Build a logger module that has one main export and still exposes a second function.`, `In ${c('logger.js')}, write ${c('log(message)')} and ${c('warn(message)')}.`, `Export ${c('log')} as the main export and also expose ${c('warn')}.`],
      9: [14, `Build a shapes module, then import it two ways: one function under a new name, and the whole module.`, `In ${c('shapes.js')}, export ${c('areaCircle')} (PI = 3.14), ${c('areaSquare')} and ${c('areaTriangle')}.`, `In ${c('app.js')}, import ${c('areaCircle')} renamed to ${c('circleArea')}, and also import the whole module.`, 'Expected: about 28.26, 16 and 6.'],
      10: [16, `Split a calculation across three modules and combine them in ${c('index.js')} to print the formatted result.`, `${c('math.js')} exports ${c('add')} and ${c('subtract')}; ${c('constants.js')} and ${c('formatter.js')} supply the constants and the formatting.`, `In ${c('index.js')}, compute ${c('add(PI, E)')}, format it and log it (${c('Result: 5.14')}).`],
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
      1: [13, `Set up a project so its server restarts automatically with nodemon.`, `Initialise the project with ${c('npm init')}.`, `Install it globally: ${c('npm install -g nodemon')}.`, `Add a ${c('nodemon server.js')} script to ${c('package.json')} and start it with ${c('npm run nodemon')}.`],
      2: [35, `Build a small cafe website with Express: a menu page whose two links lead to two routes.`, `Serve ${c('public/menu.html')}: a short menu with the links “Back to Home” and “About”.`, `${c('GET /')} replies “Welcome to our Cafe!”.`, `${c('GET /about')} replies “We serve delicious food and drinks.”.`],
      3: [52, `Build a registration form and have the server greet the user with the right salutation.`, `Serve ${c('public/register-form.html')}: first name, last name, gender (Female / Male radios) and a Register button.`, `POST to ${c('/process-form')}, parsed with ${c('express.urlencoded')}.`, 'Reply with “Ms.” or “Mr.” plus the first name.'],
      4: [64, `Extend Exercise 3 so the server rejects a form with missing fields and says which ones are missing.`, 'Check first name, last name and gender.', 'If any are missing, name all of them in the reply, not just the first.', 'If all are present, reply as in Exercise 3.'],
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
      1: [11, `Build a course registration page using only template literals: it confirms the chosen course or shows an error.`, 'Drop-down “Select a Course”: default “--Please select--”, then Web Development, Data Science, Cybersecurity.', `${c('GET /register-course')} shows the form; ${c('POST /register-course')} handles it.`, 'Show “You have successfully registered for &lt;course&gt;!”, or an error if none was chosen.'],
      2: [39, `Rebuild the Exercise 1 course registration with EJS and add a Course Type choice.`, 'Add “Course Type” radios: Full Time and Part Time, no default.', `Put the view in ${c('views/register-form.ejs')}.`, 'Show a confirmation when both are chosen, otherwise the matching error under the form.', 'Keep the earlier choices when validation fails.'],
      3: [50, `Build a tool where the user ticks countries and sees their capitals.`, 'Generate the country checkboxes from an array, five per line.', `POST to ${c('/country-form')} and look each capital up in an object.`, 'Show a table of countries and capitals, or “No country selected.”.'],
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
      1: [18, `Build a page that fetches five pieces of advice from an API and shows them in a numbered table.`, `Use ${c('async')} / ${c('await')} in a ${c('for')} loop to call ${c('https://api.adviceslip.com/advice')} five times.`, `Render ${c('views/query-result.ejs')} with the heading “Random Advice Table (5 Requests)” and columns No. and Advice.`, 'A refresh shows five new entries.'],
      2: [31, `Build a blog where users add posts that are saved to a file and listed on the page.`, 'A “My Blog” page with Title, Content and Post, then the list of posts (or “No post yet.”).', 'Newest post first; if either field is empty, add nothing (no error message needed).', 'Store posts in a JSON file, read and written asynchronously.'],
      3: [48, `Refactor the blog from Exercise 2 into the MVC pattern without changing what it does.`, `Folders: ${c('controllers')}, ${c('data')}, ${c('models')}, ${c('routes')}, ${c('views')}.`, `Routes: ${c('GET /blog-posts')} calls ${c('showForm')}; ${c('POST /blog-posts')} calls ${c('submitPost')}.`, 'Only the model reads and writes the JSON file.'],
    },
  },
  10: {
    example: [
      [6, `Create an Atlas database and a book schema, then connect with Mongoose using the string in ${c('config.env')}.`],
      [28, `Read every book: the model's ${c('retrieveAll')}, the route, the controller and an EJS view at ${c('/book-list')}.`],
    ],
    exercise: {
      1: [36, `Build a page that searches for a book by its ISBN.`, `The page renders ${c('search.ejs')}, where the user types an ISBN and presses Find.`, 'Show the book details, or “Book not found”.', 'An empty box just reloads the page.'],
      2: [43, `Build a page that adds a new book to the database from a form.`, `${c('/add-book')} renders ${c('add-book.ejs')}.`, 'On success show the new book.', 'On failure or a duplicate ISBN show “Error creating book”.', 'If nothing is entered show “All fields are required”.'],
      3: [49, `Let the user edit a book’s rating and price and save the change.`, `${c('/edit-books')} lists the books, each with an edit link to ${c('/update-book?isbn=...')}.`, 'That page shows the book for editing.', 'Submitting updates the database and shows a success message.'],
      4: [55, `Let the user delete a book after confirming.`, `Add a Delete link to ${c('/delete-book?isbn=...')}.`, 'That page shows the book and asks for confirmation.', 'Confirming deletes the document and shows a success message.'],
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
      1: [10, `Count how many times a user has visited ${c('/stats')}, using a session.`, `Set the database string and session secret in ${c('config.env')}.`, `Initialise ${c('express-session')} with the secret.`, `${c('/stats')} shows the visit count, which rises on every refresh.`],
      2: [19, `Implement user registration so new users are saved to MongoDB.`, `${c('/register')} shows the form.`, 'Save the new user to MongoDB.', `Success redirects to ${c('/login')}; failure back to ${c('/register')}.`],
      3: [22, `Implement login so only a correct username and password reaches the profile.`, 'Find the user by username and compare the password.', `On a match, store the id, username and role in the session and redirect to ${c('/profile')}.`, `Otherwise redirect back to ${c('/login')}.`],
      4: [27, `Stop visitors who are not logged in from seeing the profile page.`, `${c('/profile')} renders only when there is a user in the session.`, `Otherwise redirect to ${c('/login')}.`],
      5: [29, `Send admins to an admin page and other users to the profile page.`, 'After login, admins go to the admin page and other users to the profile page.', `The admin page redirects visitors who are not logged in to ${c('/login')}, and non-admins to ${c('/profile')}.`],
      6: [35, `Implement logout from the profile page.`, 'Clicking logout on the profile page destroys the session.', `Redirect to ${c('/login')}.`],
      7: [40, `Change the app so passwords are stored and checked as bcrypt hashes, not plain text.`, 'Store the hash at registration.', 'Compare the typed password with the hash at login.', 'Users created before this change can no longer log in.'],
    },
  },
};
