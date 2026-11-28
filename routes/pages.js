
const router = require("express").Router();

const Student = require("../models/Student");
const Subject = require("../models/Subject");
const Mark = require("../models/Mark");
const Message = require("../models/Message");
const { requireAuth } = require("../middleware/auth");

router.get("/", (req, res) => {
  res.render("home", { title: "StudentHub" });
});

router.get("/database", async (req, res, next) => {
  try {
    const [students, subjects, marks] = await Promise.all([
      Student.find().sort({ sname: 1 }).limit(100),
      Subject.find().sort({ sname: 1 }).limit(100),
      Mark.find().sort({ mdate: -1 }).limit(100)
    ]);

    res.render("database", {
      title: "Academic database",
      students,
      subjects,
      marks
    });
  } catch (err) {
    next(err);
  }
});

router.get("/messages", requireAuth, async (req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });

    res.render("messages", {
      title: "Contact messages",
      messages
    });
  } catch (err) {
    next(err);
  }
});

router.get("/graph", async (req, res, next) => {
  try {
    const [marks, subjects] = await Promise.all([
      Mark.find().lean(),
      Subject.find().lean()
    ]);

    const subjectNames = {};

    subjects.forEach(subject => {
      subjectNames[subject.id] = subject.sname;
    });

    const totals = {};

    marks.forEach(mark => {
      const key = mark.subjectid;
      const name = subjectNames[key] || "Unknown subject";

      if (!totals[key]) {
        totals[key] = {
          name,
          sum: 0,
          count: 0
        };
      }

      totals[key].sum += mark.mark;
      totals[key].count += 1;
    });

    const labels = Object.values(totals).map(item => item.name);

    const averages = Object.values(totals).map(item =>
      Math.round((item.sum / item.count) * 10) / 10
    );

    res.render("graph", {
      title: "Performance graph",
      labels: JSON.stringify(labels),
      averages: JSON.stringify(averages)
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
