
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const crypto = require("crypto");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");

const ExpressError = require("./utils/ExperssError.js");
const listingRoutes = require("./routes/listing.js");
const reviewroute = require("./routes/review.js");
const userRoutes = require("./routes/user.js");

const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const app = express();

const dbUrl = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";
// const MONGO_URL =
//     process.env.MONGO_URL ||
//     "mongodb://127.0.0.1:27017/wanderlust";

mongoose.connect(dbUrl)
    .then(() => console.log("Connected to DB"))
    .catch((err) => console.log(err));

// Session configuration
if (process.env.NODE_ENV === "production" && !process.env.SECRET) {
    throw new Error("SECRET must be configured in production");
}

const sessionOptions = {
    secret: process.env.SECRET || crypto.randomBytes(32).toString("hex"),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 * 7,
    },
};

// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Common locals
app.use((req, res, next) => {
    res.locals.currentUser = req.user || null;
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

// Routes
app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviewroute);
app.use("/", userRoutes);

app.get("/", (req, res) => {
    res.redirect("/listings");
});

// 404 handler
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

// Error handler
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    res.status(statusCode).render("listings/error", {
        err,
    });
});

app.listen(8080, () => {
    console.log("Server is working on port 8080");
});