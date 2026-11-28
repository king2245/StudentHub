
const router = require("express").Router();
const bcrypt = require("bcrypt");
const { body, validationResult } = require("express-validator");
const User = require("../models/User");

// Show registration page
router.get("/register", (req, res) => {
  res.render("auth/register", {
    title: "Create account",
    errors: []
  });
});

// Handle registration
router.post(
  "/register",
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("email").isEmail().withMessage("Enter a valid email."),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters."),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).render("auth/register", {
          title: "Create account",
          errors: errors.array()
        });
      }

      const { name, email, password } = req.body;

      if (await User.findOne({ email: email.toLowerCase() })) {
        return res.status(400).render("auth/register", {
          title: "Create account",
          errors: [{ msg: "Email is already registered." }]
        });
      }

      const passwordHash = await bcrypt.hash(password, 12);

      await User.create({
        name,
        email,
        passwordHash,
        role: "user"
      });

      // After registration, go to the login page
      res.redirect("/login");

    } catch (err) {
      next(err);
    }
  }
);

// Show login page
router.get("/login", (req, res) => {
  res.render("auth/login", {
    title: "Log in",
    error: null
  });
});

// Handle login
router.post("/login", async (req, res, next) => {
  try {
    const email = (req.body.email || "").toLowerCase().trim();

    const user = await User.findOne({ email });

    if (
      !user ||
      !(await bcrypt.compare(
        req.body.password || "",
        user.passwordHash
      ))
    ) {
      return res.status(401).render("auth/login", {
        title: "Log in",
        error: "Email or password is incorrect."
      });
    }

    // Regenerate session after successful login
    req.session.regenerate((err) => {
      if (err) return next(err);

      req.session.user = {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      };

      // Redirect according to user role
      if (user.role === "admin") {
        res.redirect("/admin");
      } else {
        res.redirect("/messages");
      }
    });

  } catch (err) {
    next(err);
  }
});

// Handle logout
router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);

    res.clearCookie("connect.sid");
    res.redirect("/");
  });
});

module.exports = router;
