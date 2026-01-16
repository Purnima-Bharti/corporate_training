const express = require("express");
const Services = require("../schema/serviceSchema"); // schema file
const router = express.Router();

// GET all trainings
router.get("/", async (req, res) => {
  try {
    const services = await Services.find();
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
