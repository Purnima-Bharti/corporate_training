// routes/trainingPageRoutes.js
const express = require("express");
const TrainingPage = require("../schema/TrainingPage");

const router = express.Router();

// ✅ GET all training page data
router.get("/", async (req, res) => {
  try {
    const pages = await TrainingPage.find(); // fetch all documents
    res.json(pages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
