const express = require("express");
const { sendContactMessage } = require("../controllers/contactController");

const router = express.Router();


// POST endpoint for contact form
router.post("/contact", sendContactMessage);


module.exports = router; // <-- CommonJS export
