const router = require("express").Router();

const statistics = {
    totalStudents: 250,
    totalSubjects: 24,
    totalTeachers: 18,
    activeStudents: 218,
    averageGrade: 4.2,
    attendanceRate: 92
};

const departments = [
    { name: "Computer Science", students: 100 },
    { name: "Engineering", students: 80 },
    { name: "Mathematics", students: 70 }
];

// Academic overview
router.get("/", (req, res) => {
    res.json({
        title: "Academic overview",
        statistics
    });
});

// Department statistics
router.get("/departments", (req, res) => {
    res.json(departments);
});

// Attendance report
router.get("/attendance", (req, res) => {
    res.json({
        present: 230,
        absent: 20,
        attendanceRate: 92
    });
});

// Performance report
router.get("/performance", (req, res) => {
    res.json({
        labels: [
            "Programming",
            "Databases",
            "Mathematics",
            "Networking",
            "Cloud Computing"
        ],
        averages: [4.5, 4.2, 3.8, 4.1, 4.7]
    });
});

// Monthly report
router.get("/monthly", (req, res) => {
    res.json([
        { month: "January", registrations: 25 },
        { month: "February", registrations: 32 },
        { month: "March", registrations: 41 },
        { month: "April", registrations: 28 },
        { month: "May", registrations: 35 }
    ]);
});

// Simulate report generation
router.post("/generate", (req, res) => {
    res.json({
        status: "success",
        message: "Demo report generated",
        generatedAt: new Date().toISOString()
    });
});

module.exports = router;