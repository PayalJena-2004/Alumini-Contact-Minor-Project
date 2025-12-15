// const express = require("express");
// const mongoose = require("mongoose");
// const session = require("express-session");
// const passport = require("passport");
// const User = require("./models/user");
// const path = require("path");
// const Company = require("./models/company");
// const Experience = require("./models/experience");


// const app = express();
// app.use(express.urlencoded({ extended: true }));
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.use(express.static("public"));

// async function main() {
//   await mongoose.connect("mongodb://127.0.0.1:27017/alumni");
//   console.log("Database connected successfully");
// }
// main().catch(err => console.log(err));

// // Session setup
// app.use(
//   session({
//     secret: "mysupersecretcode",
//     resave: false,
//     saveUninitialized: false,
//     cookie: {
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//       httpOnly: true,
//     },
//   })
// );

// // Passport setup
// app.use(passport.initialize());
// app.use(passport.session());

// passport.use(User.createStrategy());
// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());

// /* =======================
//    AUTH MIDDLEWARE
// ======================= */
// function isLoggedIn(req, res, next) {
//   if (req.isAuthenticated()) {
//     return next();
//   }
//   res.redirect("/login");
// }

// /* =======================
//    ROUTES
// ======================= */

// // Register
// app.get("/register", (req, res) => {
//   res.render("register");
// });

// app.post("/register", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const newUser = new User({ email });

//     await User.register(newUser, password);

//     passport.authenticate("local")(req, res, () => {
//       res.redirect("/landing"); // ✅ go to landing
//     });
//   } catch (err) {
//     console.log(err);
//     res.send(err.message);
//   }
// });

// // Login
// // app.get("/login", (req, res) => {
// //   res.render("login");
// // });
// app.get("/login", (req, res) => {
//   if (req.query.redirect) {
//     req.session.returnTo = req.query.redirect;
//   }
//   res.render("login");
// });


// // app.post("/login", (req, res, next) => {
// //   passport.authenticate("local", (err, user, info) => {
// //     if (err) {
// //       console.log("Auth error:", err);
// //       return next(err);
// //     }

// //     if (!user) {
// //       console.log("Login failed");
// //       return res.redirect("/login");
// //     }

// //     req.logIn(user, (err) => {
// //       if (err) {
// //         console.log("Login error:", err);
// //         return next(err);
// //       }

// //       console.log("Login successful");
// //       return res.redirect("/landing"); // ✅ GUARANTEED redirect
// //     });
// //   })(req, res, next);
// // });

// app.post("/login", (req, res, next) => {
//   passport.authenticate("local", (err, user, info) => {
//     if (err) return next(err);
//     if (!user) return res.redirect("/login");

//     req.logIn(user, (err) => {
//       if (err) return next(err);

//       // Redirect to intended page
//       const redirectUrl = req.session.returnTo || "/landing";
//       delete req.session.returnTo;
//       return res.redirect(redirectUrl);
//     });
//   })(req, res, next);
// });

// // Landing Page (Protected)
// app.get("/landing", isLoggedIn, (req, res) => {
//   res.render("landing", { user: req.user });
// });
// // List all companies
// app.get("/companies", async (req, res) => {
//   try {
//     const companies = await Company.find({});
//     res.render("companies", { companies }); // pass to EJS
//   } catch (err) {
//     console.log(err);
//     res.send("Error fetching companies");
//   }
// });

// // Get single company details
// // app.get("/companies/:id", async (req, res) => {
// //   const { id } = req.params;
// //   try {
// //     const company = await Company.findById(id);
// //     if (!company) return res.status(404).send("Company not found");
// //     res.render("companyDetails", { company });
// //   } catch (err) {
// //     console.log(err);
// //     res.status(500).send("Error fetching company details");
// //   }
// // });
// // app.get("/companies/:id", async (req, res) => {
// //   try {
// //     const company = await Company.findById(req.params.id);

// //     const experiences = await Experience.find({
// //       company: company._id,
// //       status: "approved"
// //     }).populate("student", "email");

// //     res.render("companyDetails", { 
// //       company, 
// //       experiences,
// //       user: req.user 
// //     });

// //   } catch (err) {
// //     console.log(err);
// //     res.send("Error");
// //   }
// // });
// app.get("/companies/:id", async (req, res) => {
//   try {
//     const company = await Company.findById(req.params.id);

//     // Get all approved experiences
//     const experiences = await Experience.find({
//       company: company._id,
//       status: "approved"
//     }).populate("student", "email"); // show student email

//     res.render("companyDetails", { 
//       company, 
//       experiences,
//       user: req.user // pass user if logged in
//     });

//   } catch (err) {
//     console.log(err);
//     res.send("Error fetching company details");
//   }
// });


// app.post("/companies/:id/experience", isLoggedIn, async (req, res) => {
//   try {
//     await Experience.create({
//       company: req.params.id,
//       student: req.user._id,
//       batchYear: req.body.batchYear,
//       role: req.body.role,
//       roundsDescription: req.body.roundsDescription,
//       questionsAsked: req.body.questionsAsked,
//       tips: req.body.tips,
//       difficultyLevel: req.body.difficultyLevel,
//        status: "approved" 
//     });

//     res.redirect(`/companies/${req.params.id}`);

//   } catch (err) {
//     console.log(err);
//     res.send("Error saving experience");
//   }
// });
// // Show add experience page
// // app.get("/companies/:id/experience/new", isLoggedIn, async (req, res) => {
// //   const company = await Company.findById(req.params.id);
// //   res.render("addExperience", { company });
// // });

// // Show add experience page
// app.get("/companies/:id/experience/new", isLoggedIn, async (req, res) => {
//   const company = await Company.findById(req.params.id);
  
//   // Pass user to EJS
//   res.render("addExperience", { 
//     company, 
//     user: req.user 
//   });
// });

// // Logout
// app.get("/logout", (req, res, next) => {
//   req.logout(function (err) {
//     if (err) return next(err);
//     res.redirect("/login");
//   });
// });

// app.listen(3000, () => {
//   console.log("Server is running on http://localhost:3000");
// });
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const User = require("./models/user");
const path = require("path");
const Company = require("./models/company");
const Experience = require("./models/experience");
const Question = require("./models/Question"); 
 
const app = express();
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static("public"));

// MongoDB connection
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/alumni");
  console.log("Database connected successfully");
}
main().catch(err => console.log(err));

// Session setup
app.use(session({
  secret: "mysupersecretcode",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000, httpOnly: true },
}));

// Passport setup
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Auth middleware
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect(`/login?redirect=${req.originalUrl}`);
}

// ================= ROUTES =================

// Register
app.get("/register", (req, res) => res.render("register"));
app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;
    const newUser = new User({ email });
    await User.register(newUser, password);
    passport.authenticate("local")(req, res, () => {
      res.redirect("/landing");
    });
  } catch (err) { res.send(err.message); }
});

// Login
// app.get("/login", (req, res) => {
//   if (req.query.redirect) req.session.returnTo = req.query.redirect;
//   res.render("login");
// });
app.get("/login", (req, res) => {
  // If a redirect query exists, store it in session
  if (req.query.redirect) {
    req.session.returnTo = req.query.redirect;
  }
  res.render("login");
});


// app.post("/login", (req, res, next) => {
//   passport.authenticate("local", (err, user) => {
//     if (err) return next(err);
//     if (!user) return res.redirect("/login");

//     req.logIn(user, (err) => {
//       if (err) return next(err);
//       const redirectUrl = req.session.returnTo || "/landing";
//       delete req.session.returnTo;
//       res.redirect(redirectUrl);
//     });
//   })(req, res, next);
// });
app.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user) => {
    if (err) return next(err);
    if (!user) return res.redirect("/login");

    req.logIn(user, (err) => {
      if (err) return next(err);

      // Redirect to the page user wanted before login
      const redirectUrl = req.session.returnTo || "/landing"; // fallback to landing
      delete req.session.returnTo;
      return res.redirect(redirectUrl);
    });
  })(req, res, next);
});

// Logout
app.get("/logout", (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect("/login");
  });
});

// Landing page
app.get("/landing", isLoggedIn, (req, res) => res.render("landing", { user: req.user }));

// List all companies
app.get("/companies", async (req, res) => {
  const companies = await Company.find({});
  res.render("companies", { companies });
});

// Company details + experiences
app.get("/companies/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    const experiences = await Experience.find({ company: company._id, status: "approved" })
                                        .populate("student", "email");
    res.render("companyDetails", { company, experiences, user: req.user });
  } catch (err) { res.send("Error fetching company details"); }
});

// Add experience page
app.get("/companies/:id/experience/new", isLoggedIn, async (req, res) => {
  const company = await Company.findById(req.params.id);
  res.render("addExperience", { company, user: req.user });
});

// Submit experience
app.post("/companies/:id/experience", isLoggedIn, async (req, res) => {
  try {
    await Experience.create({
      company: req.params.id,
      student: req.user._id,
      batchYear: req.body.batchYear,
      role: req.body.role,
      roundsDescription: req.body.roundsDescription,
      questionsAsked: req.body.questionsAsked,
      tips: req.body.tips,
      difficultyLevel: req.body.difficultyLevel,
      status: "approved"
    });
    res.redirect(`/companies/${req.params.id}`);
  } catch (err) { res.send("Error saving experience"); }
});
// Resources page
app.get("/resources", isLoggedIn, (req, res) => {
    res.render("resources");
});

// You can create further routes for each resource
app.get("/resources/aptitude", isLoggedIn, (req, res) => {
    res.send("Aptitude resources coming soon...");
});

app.get("/resources/dsa", isLoggedIn, (req, res) => {
    res.send("DSA resources coming soon...");
});

app.get("/resources/resume", isLoggedIn, (req, res) => {
    res.send("Resume templates coming soon...");
});

app.get("/resources/mock-interviews", isLoggedIn, (req, res) => {
    res.send("Mock interview preparation coming soon...");
});
// Mock Test Landing Page
app.get("/mock-test", isLoggedIn, async (req, res) => {
    // Fetch all questions from DB
    const questions = await Question.find({});
    res.render("mockTest", { questions });
});

// Handle Test Submission
app.post("/mock-test", isLoggedIn, async (req, res) => {
    const questions = await Question.find({});
    let score = 0;
    let total = questions.length;
    let answers = req.body; // { "1": "1", "2": "0", ... } from form inputs

    // Calculate score
    questions.forEach(q => {
        const userAnswer = Number(answers[q._id]); // user's selected index
        if (userAnswer === q.answer) score++;
    });

    res.render("mockResult", { score, total });
});
// Server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
