const router = require("express").Router();
const { body, validationResult } = require("express-validator");
const Message = require("../models/Message");

router.get("/contact", (req, res) => res.render("contact", { title: "Contact us", errors: [] }));
router.post("/contact",
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("email").isEmail().withMessage("Enter a valid email."),
  body("message").trim().isLength({ min: 10, max: 3000 }).withMessage("Message must be 10–3000 characters."),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).render("contact", { title: "Contact us", errors: errors.array() });
      await Message.create({ name: req.body.name, email: req.body.email, message: req.body.message });
      req.session.notice = "Your message has been sent.";
      res.redirect("/contact");
    } catch (err) { next(err); }
  }
);
module.exports = router;
