const router = require("express").Router();

const courses = [
    {
        id: 1,
        name: "Computer Science",
        credits: 6,
        teacher: "Professor Smith"
    },
    {
        id: 2,
        name: "Database Systems",
        credits: 5,
        teacher: "Professor Brown"
    },
    {
        id: 3,
        name: "Web Development",
        credits: 4,
        teacher: "Professor Wilson"
    },
    {
        id: 4,
        name: "Cloud Computing",
        credits: 5,
        teacher: "Professor Miller"
    }
];

// Display all courses
router.get("/", (req, res) => {
    res.json(courses);
});

// Search courses
router.get("/search", (req, res) => {
    const query = String(req.query.q || "").toLowerCase();

    const results = courses.filter(course =>
        course.name.toLowerCase().includes(query)
    );

    res.json(results);
});

// Display course statistics
router.get("/statistics", (req, res) => {
    const totalCredits = courses.reduce(
        (sum, course) => sum + course.credits, 0
    );

    res.json({
        totalCourses: courses.length,
        totalCredits,
        averageCredits: totalCredits / courses.length
    });
});

// Find course by ID
router.get("/:id", (req, res) => {
    const course = courses.find(
        item => item.id === Number(req.params.id)
    );

    if (!course) {
        return res.status(404).json({
            message: "Course not found"
        });
    }

    res.json(course);
});

module.exports = router;