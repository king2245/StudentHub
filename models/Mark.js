
const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  studentid: {
    type: Number,
    required: true
  },
  mdate: {
    type: Date,
    required: true
  },
  mark: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    required: true,
    trim: true
  },
  subjectid: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model("Mark", schema);
