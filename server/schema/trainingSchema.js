const mongoose = require("mongoose");
// const syllabusDetailschema = require("./syllabusDetail");

const trainingSchema = new mongoose.Schema({
  
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: false  // optional if you might not always have images
  },
  duration: {
    type: String,
    required: true
  },
  level: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"], // restrict values
    required: true
  },
  price: {
    type: String,
    required: true
  },
  syllabus: {
    type: Array

  },
  
  rating: {
    type: String,
    required: false
  }
  
},

{ timestamps: true }); // adds createdAt, updatedAt
// syllabus:[syllabusDetailschema]

module.exports = mongoose.model("trainings", trainingSchema);
