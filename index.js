require('dotenv').config();
const express = require('express');
const path = require('path');
const routes = require('./routes/routes');
const cookieParser = require("cookie-parser");
const db = require('./config/db/db');
const bodyParser = require('body-parser');
const passport = require('passport');
const expressSession = require('express-session');
const flash = require("express-flash");

const port = process.env.PORT || 3000;

// Connect to MongoDB
db();

const server = express();

// View Engine
server.set("view engine", "ejs");
server.set("views", path.join(__dirname, "views"));

// Middlewares
server.use(bodyParser.urlencoded({ extended: true }));
server.use(bodyParser.json());
server.use(cookieParser());

// Static Files
server.use(express.static(path.join(__dirname, "public")));
server.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Session
server.use(expressSession({ 
    secret: process.env.SESSION_SECRET || 'My-app', 
    resave: false, 
    saveUninitialized: false 
}));

// Passport Auth
server.use(passport.initialize());
server.use(passport.session());

// Flash Messages
server.use(flash());

// Make flash messages available in all templates
server.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

// Routes
server.use("/", routes);

server.listen(port, (err) => {
    if (!err) {
        console.log(`Server is running on port:`, port);
    } else {
        console.error("Server starting error: ", err);
    }
});
