const express = require("express");
const SoftSkill = require("../schema/softSkillSchema"); // schema file
const router = express.Router();

// GET all trainings
router.get("/", async (req, res) => {
  try {
    const softskills = await SoftSkill.find();
    res.json(softskills);
    console.log(softskills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
