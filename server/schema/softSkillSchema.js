const mongoose = require("mongoose");

const softSkillSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: ["corporate", "college", "softskill"], // optional: restrict to known categories
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
  video: {
    type: String
  },
  image: {
    type: String
  },
}, { timestamps: true }); // optional: adds createdAt and updatedAt fields

// Export the model
const SoftSkill = mongoose.model("softskills", softSkillSchema);

module.exports = SoftSkill;