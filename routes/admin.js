const router = require("express").Router();
const { body, validationResult } = require("express-validator");

const Student = require("../models/Student");
const { requireAdmin } = require("../middleware/auth");

router.use(requireAdmin);

// Display all students
router.get("/", async (req, res, next) => {
  try {
    const students = await Student.find().sort({ id: 1 });

    res.render("admin/students", {
      title: "Manage students",
      students,
      errors: []
    });
  } catch (err) {
    next(err);
  }
});

// Add a new student
router.post(
  "/students",
  body("id").trim().notEmpty().withMessage("Student ID is required."),
  body("sname").trim().notEmpty().withMessage("Student name is required."),
  body("class").trim().notEmpty().withMessage("Class is required."),
  body("boy").trim().notEmpty().withMessage("Boy value is required."),

  async (req, res, next) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        const students = await Student.find().sort({ id: 1 });

        return res.status(400).render("admin/students", {
          title: "Manage students",
          students,
          errors: errors.array()
        });
      }

      await Student.create({
        id: Number(req.body.id),
        sname: req.body.sname,
        class: req.body.class,
        boy: Number(req.body.boy)
      });

      res.redirect("/admin");
    } catch (err) {
      next(err);
    }
  }
);

// Update a student
router.post("/students/:id/update", async (req, res, next) => {
  try {
    await Student.findByIdAndUpdate(
      req.params.id,
      {
        sname: req.body.sname,
        class: req.body.class,
        boy: Number(req.body.boy)
      },
      { runValidators: true }
    );

    res.redirect("/admin");
  } catch (err) {
    next(err);
  }
});

// Delete a student
router.post("/students/:id/delete", async (req, res, next) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/admin");
  } catch (err) {
    next(err);
  }
});

module.exports = router;
