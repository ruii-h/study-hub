// A trimmed copy of one slice (clubs) of the hobbyclub practice app: enough to show how the folders connect.
// No config values, secrets or seed data belong here.
export type FileId = 'server' | 'routes' | 'auth' | 'controller' | 'club' | 'user' | 'list' | 'detail' | 'create' | 'nav';
export type SkelFile = { path: string; folder: string; job: string; uses: FileId[]; code: string };

export const FILES: Record<FileId, SkelFile> = {
  server: {
    path: 'server.js', folder: '', job: 'The entry point. Sets up global middleware, plugs in each router, connects to MongoDB, then listens.', uses: ['routes'],
    code: `const express  = require("express");
const mongoose = require("mongoose");
const session  = require("express-session");
const dotenv   = require("dotenv");
const path     = require("path");

dotenv.config({ path: "./config.env" });
const server = express();

// global middleware: runs for every request, top to bottom
server.use(express.urlencoded({ extended: true }));           // fills req.body
server.use(express.static(path.join(__dirname, "public")));   // css, images
server.use(session({                                          // fills req.session
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

server.set("view engine", "ejs");

// every view can now read userId and role
server.use((req, res, next) => {
    res.locals.userId = req.session.userId || null;
    res.locals.role   = req.session.role   || null;
    next();
});

// routers
const clubRoutes = require("./routes/club-routes");
server.use("/clubs", clubRoutes);

// nothing matched
server.use((req, res) => {
    res.status(404).send("<h1>404 - Page Not Found</h1>");
});

const startApp = async () => {
    await mongoose.connect(process.env.DB);
    server.listen(8000, "localhost");
};
startApp();`,
  },
  routes: {
    path: 'routes/club-routes.js', folder: 'routes', job: 'Maps a method and URL to the functions that handle it. No logic here.', uses: ['auth', 'controller'],
    code: `const express  = require("express");
const router   = express.Router();
const auth     = require("../middleware/auth-middleware");
const clubCtrl = require("../controllers/club-controller");

// the "/clubs" prefix was added in server.js
router.get("/", clubCtrl.showClubs);

// "/create" must come before "/:id", or "create" is read as an id
router.get("/create",  auth.isAdmin, clubCtrl.showCreateClub);
router.post("/create", auth.isAdmin, clubCtrl.submitCreateClub);

router.get("/:id", clubCtrl.showClubDetail);

module.exports = router;`,
  },
  auth: {
    path: 'middleware/auth-middleware.js', folder: 'middleware', job: 'Guards. Each one either calls next() to let the request through, or redirects and stops it.', uses: [],
    code: `exports.isLoggedIn = (req, res, next) => {
    if (!req.session.userId) {
        return res.redirect("/accounts/signin");
    }
    next();
};

exports.isAdmin = (req, res, next) => {
    if (!req.session.userId) {
        return res.redirect("/accounts/signin"); // not logged in
    }
    if (req.session.role !== "admin") {
        return res.redirect("/users/feed");      // not an admin
    }
    next();                                      // carry on to the controller
};`,
  },
  controller: {
    path: 'controllers/club-controller.js', folder: 'controllers', job: 'Reads the request, asks the models for data, then renders a view or redirects.', uses: ['club', 'user', 'list', 'detail', 'create'],
    code: `const Club = require("../models/club-model");
const User = require("../models/user-model");

exports.showClubs = async (req, res) => {
    try {
        const clubs = await Club.getAllClubs();
        res.render("club-list", { clubs });
    } catch (error) {
        res.send("Error reading database.");
    }
};

exports.showClubDetail = async (req, res) => {
    try {
        const club = await Club.findById(req.params.id);
        if (!club) return res.send("Club not found.");
        const members = await User.findMembersByClub(req.params.id);
        const isMember = req.session.userId
            ? members.some(m => m._id.toString() === req.session.userId.toString())
            : false;
        res.render("club-detail", { club, members, isMember });
    } catch (error) {
        res.send("Error reading database.");
    }
};

exports.showCreateClub = (req, res) => {
    res.render("club-create", { msg: "" });
};

exports.submitCreateClub = async (req, res) => {
    try {
        const club = await Club.createClub({
            name:            req.body.name,
            description:     req.body.description,
            commitmentLevel: req.body.commitmentLevel || "medium",
            createdBy:       req.session.userId
        });
        res.redirect("/clubs/" + club._id);
    } catch (error) {
        res.render("club-create", { msg: "Error." });
    }
};`,
  },
  club: {
    path: 'models/club-model.js', folder: 'models', job: 'The shape of a club, and the only place that talks to the clubs collection.', uses: [],
    code: `const mongoose = require("mongoose");

const clubSchema = new mongoose.Schema({
    name:            { type: String, required: true, unique: true, trim: true },
    description:     { type: String, default: "" },
    hobbies:         [{ type: String }],
    createdBy:       { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    commitmentLevel: { type: String, enum: ["low", "medium", "high"], default: "medium" }
}, { timestamps: true });

// model name, schema, collection name
const Club = mongoose.model("Club", clubSchema, "clubs");

exports.getAllClubs = () => {
    return Club.find();
};

exports.findById = (id) => {
    return Club.findById(id);
};

exports.createClub = (data) => {
    return Club.create(data);
};`,
  },
  user: {
    path: 'models/user-model.js', folder: 'models', job: 'The users collection. A user keeps the ids of the clubs they joined.', uses: [],
    code: `const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName:  { type: String, default: "" },
    clubs:     [{ type: mongoose.Schema.Types.ObjectId, ref: "Club" }]
    // ...email, password, roleType and more
});

const User = mongoose.model("User", userSchema, "users");

exports.findMembersByClub = (clubId) => {
    return User.find({ clubs: clubId });
};`,
  },
  list: {
    path: 'views/club-list.ejs', folder: 'views', job: 'Turns the clubs array into a table. Gets clubs from the controller and role from res.locals.', uses: ['nav'],
    code: `<%- include('common/nav') %>

<h1>All Clubs</h1>

<% if (role === "admin") { %>
    <a href="/clubs/create">Create Club</a>
<% } %>

<% if (clubs.length === 0) { %>
    <p>No clubs yet.</p>
<% } else { %>
    <table>
        <% for (let i = 0; i < clubs.length; i++) { %>
            <tr>
                <td><%= clubs[i].name %></td>
                <td><%= clubs[i].hobbies.join(", ") %></td>
                <td><a href="/clubs/<%= clubs[i]._id %>">View</a></td>
            </tr>
        <% } %>
    </table>
<% } %>`,
  },
  detail: {
    path: 'views/club-detail.ejs', folder: 'views', job: 'One club and its members. The buttons shown depend on who is looking.', uses: ['nav'],
    code: `<%- include('common/nav') %>

<h1><%= club.name %></h1>
<p><%= club.description || "No description." %></p>

<% if (userId) { %>
    <% if (isMember) { %>
        <form action="/users/clubs/<%= club._id %>/leave" method="post">
            <button type="submit">Leave Club</button>
        </form>
    <% } else { %>
        <form action="/users/clubs/<%= club._id %>/join" method="post">
            <button type="submit">Join Club</button>
        </form>
    <% } %>
<% } %>

<h2>Members (<%= members.length %>)</h2>
<% members.forEach((m) => { %>
    <p><%= m.firstName %> <%= m.lastName %></p>
<% }) %>`,
  },
  create: {
    path: 'views/club-create.ejs', folder: 'views', job: 'The form. Each name attribute becomes a key of req.body.', uses: ['nav'],
    code: `<%- include('common/nav') %>

<h1>Create Club</h1>

<% if (msg) { %>
    <p class="error"><%= msg %></p>
<% } %>

<form action="/clubs/create" method="post">
    <input type="text" name="name" required>
    <textarea name="description"></textarea>
    <select name="commitmentLevel">
        <option value="low">Low</option>
        <option value="medium" selected>Medium</option>
        <option value="high">High</option>
    </select>
    <button type="submit">Create Club</button>
</form>`,
  },
  nav: {
    path: 'views/common/nav.ejs', folder: 'views', job: 'A partial shared by every page. It reads userId and role without any controller passing them.', uses: [],
    code: `<link rel="stylesheet" href="/css/style.css">
<nav>
    <a href="/clubs">Clubs</a>
    <% if (userId) { %>
        <% if (role === "admin") { %>
            <a href="/users/list">Manage Users</a>
        <% } %>
        <a href="/accounts/signout">Sign Out</a>
    <% } else { %>
        <a href="/accounts/signin">Sign In</a>
    <% } %>
</nav>`,
  },
};

/** One step of a request: where it is, which lines are doing the work (matched by text), and what happens. */
export type Step = { file: FileId; mark: string[]; say: string; carry: string };
export type Trace = { key: string; title: string; start: string; end: string; steps: Step[] };

export const TRACES: Trace[] = [
  {
    key: 'list', title: 'View all clubs', start: 'GET /clubs', end: 'The browser receives an HTML table of clubs.',
    steps: [
      { file: 'server', mark: ['require("./routes/club-routes")', 'server.use("/clubs"'], say: 'The URL starts with /clubs, so server.js hands the request to the club router.', carry: 'GET /clubs' },
      { file: 'routes', mark: ['router.get("/", '], say: 'What is left of the URL is /. This line picks the controller function.', carry: 'the request, with "/clubs" already matched' },
      { file: 'controller', mark: ['await Club.getAllClubs()'], say: 'The controller does not query the database itself. It asks the model.', carry: 'call showClubs(req, res)' },
      { file: 'club', mark: ['exports.getAllClubs', 'return Club.find();'], say: 'The model runs the query and returns every club.', carry: 'call getAllClubs()' },
      { file: 'controller', mark: ['res.render("club-list"'], say: 'Back in the controller: render the view and pass it the clubs.', carry: 'an array of club documents' },
      { file: 'list', mark: ['clubs.length', 'for (let i', 'clubs[i]'], say: 'EJS loops over clubs and builds the HTML.', carry: '{ clubs }' },
    ],
  },
  {
    key: 'detail', title: 'View one club', start: 'GET /clubs/:id', end: 'The page shows the club, its members and the right button.',
    steps: [
      { file: 'server', mark: ['server.use("/clubs"'], say: 'Same router, because the URL still starts with /clubs.', carry: 'GET /clubs/<an id>' },
      { file: 'routes', mark: ['router.get("/:id"'], say: ':id captures that part of the URL into req.params.id.', carry: 'the request, with "/clubs" already matched' },
      { file: 'controller', mark: ['await Club.findById(req.params.id)', 'await User.findMembersByClub'], say: 'One controller can use two models: the club, then the users who joined it.', carry: 'req.params.id' },
      { file: 'club', mark: ['exports.findById', 'return Club.findById(id);'], say: 'The club model fetches one club.', carry: 'the id' },
      { file: 'user', mark: ['exports.findMembersByClub', 'return User.find({ clubs'], say: 'The user model finds everyone whose clubs array holds this id.', carry: 'the id again' },
      { file: 'controller', mark: ['res.render("club-detail"'], say: 'Three values go to the view. userId and role are already there through res.locals.', carry: '{ club, members, isMember }' },
      { file: 'detail', mark: ['club.name', 'if (userId)', 'if (isMember)', 'members'], say: 'The view decides what to show.', carry: 'locals used to build the page' },
    ],
  },
  {
    key: 'form', title: 'Open the create form', start: 'GET /clubs/create', end: 'An admin sees an empty form. Anyone else is redirected.',
    steps: [
      { file: 'server', mark: ['server.use(session', 'res.locals', 'server.use("/clubs"'], say: 'The session is loaded first, so later code knows who is asking.', carry: 'GET /clubs/create' },
      { file: 'routes', mark: ['router.get("/create"'], say: 'Two functions on one route. They run left to right.', carry: 'the request plus req.session' },
      { file: 'auth', mark: ['exports.isAdmin', 'req.session.role', 'res.redirect', 'next();                                      //'], say: 'The guard redirects, or calls next() to reach the controller.', carry: 'req and res' },
      { file: 'controller', mark: ['exports.showCreateClub', 'res.render("club-create", { msg: "" })'], say: 'Nothing to fetch. Render the form with an empty message.', carry: 'next()' },
      { file: 'create', mark: ['<form action', 'name="'], say: 'The form will POST to /clubs/create.', carry: '{ msg: "" }' },
    ],
  },
  {
    key: 'save', title: 'Save a new club', start: 'POST /clubs/create', end: 'The redirect makes a new GET /clubs/:id, so refreshing does not submit twice.',
    steps: [
      { file: 'create', mark: ['<form action', 'name="', 'type="submit"'], say: 'The admin presses Create Club. The fields travel in the request body.', carry: 'the admin clicks submit' },
      { file: 'server', mark: ['express.urlencoded', 'server.use("/clubs"'], say: 'urlencoded turns the body into req.body before any route sees it.', carry: 'POST body: name, description, commitmentLevel' },
      { file: 'routes', mark: ['router.post("/create"'], say: 'Same URL as the form, different method, so a different handler.', carry: 'req.body, now filled in' },
      { file: 'auth', mark: ['exports.isAdmin', 'next();                                      //'], say: 'Guard the POST too: anyone can send a request without opening the form.', carry: 'req, still carrying session and body' },
      { file: 'controller', mark: ['await Club.createClub', 'req.body.', 'req.session.userId'], say: 'Build the object from req.body and the session, and pass it to the model.', carry: 'next()' },
      { file: 'club', mark: ['const clubSchema', 'enum:', 'exports.createClub', 'return Club.create(data);'], say: 'The schema checks the data, then the document is inserted.', carry: 'a plain object of club fields' },
      { file: 'controller', mark: ['res.redirect("/clubs/" + club._id)'], say: 'Redirect to the new club. On failure the form is rendered again with a message.', carry: 'the saved club, with its new _id' },
    ],
  },
];
