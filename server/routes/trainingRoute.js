const express = require("express");
const Training = require("../schema/trainingSchema"); // schema file
const router = express.Router();

// GET all trainings
router.get("/", async (req, res) => {
  try {
    const trainings = await Training.find();
    res.json(trainings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single training by ID
router.get("/:id", async (req, res) => {
  try {
    const course = await Training.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;