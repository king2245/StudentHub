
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
  category: {
    type: String,
    trim: true,
    required: true
  }
});

module.exports = mongoose.model("Subject", schema);
