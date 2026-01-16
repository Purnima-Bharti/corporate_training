// models/TrainingPage.js
const mongoose = require("mongoose");

// ✅ Schema for testimonials
const testimonialSchema = new mongoose.Schema({
  name: String,
  feedback: String,
  image: String,
});

// ✅ Schema for Why Choose Us section
const chooseUsSchema = new mongoose.Schema({
  title: String,
  description: String,
  icon: String,
});

// ✅ Main Training Page schema
const trainingPageSchema = new mongoose.Schema({
  heroTitle: String,
  heroDescription: String,
  heroImage: String,

  whyChooseUs: [chooseUsSchema],

  whoCanAttend: [String],
  attendImage: String,

  trainingFormat: {
    mode: String,
    schedule: String,
    learningStyle: String,
    support: String,
    image: String,
  },

  duration: String,
  fees: String,

  testimonials: [testimonialSchema],

  contactEmail: String,
  contactPhone: String,
});

module.exports = mongoose.model("TrainingPage", trainingPageSchema);
