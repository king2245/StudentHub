
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const path = require("path");

const authRoutes = require("./routes/auth");
const pageRoutes = require("./routes/pages");
const contactRoutes = require("./routes/contact");
const adminRoutes = require("./routes/admin");
const { attachUser } = require("./middleware/auth");

const app = express();
const PORT = process.env.PORT || 3000;

// Trust Render's proxy so secure cookies work over HTTPS
app.set("trust proxy", 1);

if (!process.env.MONGODB_URI || !process.env.SESSION_SECRET) {
  console.error("Missing MONGODB_URI or SESSION_SECRET. Copy .env.example to .env and configure it.");
  process.exit(1);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 1000 * 60 * 60 * 4
  }
}));

app.use(attachUser);

app.use((req, res, next) => {
  res.locals.notice = req.session.notice || null;
  delete req.session.notice;
  next();
});

app.use("/", pageRoutes);
app.use("/", authRoutes);
app.use("/", contactRoutes);
app.use("/admin", adminRoutes);

app.use((req, res) => {
  res.status(404).render("404", { title: "Page not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("error", { title: "Something went wrong" });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB Atlas");
    app.listen(PORT, () => {
      console.log(`StudentHub running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
