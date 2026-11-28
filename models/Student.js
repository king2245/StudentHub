
const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  sname: {
    type: String,
    required: true,
    trim: true
  },
  class: {
    type: String,
    required: true,
    trim: true
  },
  boy: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model("Student", schema);
