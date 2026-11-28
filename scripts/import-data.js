
require("dotenv").config();

const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const Student = require("../models/Student");
const Subject = require("../models/Subject");
const Mark = require("../models/Mark");

function readRows(filename) {
  const filePath = path.join(__dirname, "..", "data", filename);

  return fs.readFileSync(filePath, "utf8")
    .replace(/^\uFEFF/, "")
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map(line => line.split("\t"));
}

async function importData() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from .env");
    }

    const studentRows = readRows("students.txt");
    const subjectRows = readRows("subjects.txt");
    const markRows = readRows("marks.txt");

    const students = studentRows.map(
      ([id, sname, studentClass, boy]) => ({
        id: Number(id),
        sname,
        class: studentClass,
        boy: Number(boy)
      })
    );

    const subjects = subjectRows.map(
      ([id, sname, category]) => ({
        id: Number(id),
        sname,
        category
      })
    );

    const marks = markRows.map(
      ([studentid, mdate, mark, type, subjectid], index) => ({
        id: index + 1,
        studentid: Number(studentid),
        mdate: new Date(mdate.replace(/\./g, "-")),
        mark: Number(mark),
        type,
        subjectid: Number(subjectid)
      })
    );

    // Validate the imported data before changing the database.
    if (
      students.some(s =>
        !Number.isFinite(s.id) || !s.sname || !s.class
      ) ||
      subjects.some(s =>
        !Number.isFinite(s.id) || !s.sname || !s.category
      ) ||
      marks.some(m =>
        !Number.isFinite(m.studentid) ||
        !Number.isFinite(m.subjectid) ||
        !Number.isFinite(m.mark) ||
        Number.isNaN(m.mdate.getTime()) ||
        !m.type
      )
    ) {
      throw new Error("Invalid data found. Database was not changed.");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected to MongoDB.");

    // Remove outdated indexes from the starter project.
    const studentIndexes = await Student.collection.indexes();
    if (studentIndexes.some(index => index.name === "studentId_1")) {
      await Student.collection.dropIndex("studentId_1");
      console.log("Removed old studentId index.");
    }

    const subjectIndexes = await Subject.collection.indexes();
    if (subjectIndexes.some(index => index.name === "subjectCode_1")) {
      await Subject.collection.dropIndex("subjectCode_1");
      console.log("Removed old subjectCode index.");
    }

    console.log("Students:", students.length);
    console.log("Subjects:", subjects.length);
    console.log("Marks:", marks.length);

    console.log("Replacing existing imported records...");

    await Student.deleteMany({});
    await Subject.deleteMany({});
    await Mark.deleteMany({});

    await Student.insertMany(students);
    await Subject.insertMany(subjects);
    await Mark.insertMany(marks);

    console.log("All three datasets imported successfully!");

  } catch (error) {
    console.error("Import failed:", error);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

importData();

