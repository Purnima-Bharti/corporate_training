const express = require("express");
const Service = require("../schema/serviceModel");

const router = express.Router();

// ✅ GET all services
router.get("/", async (req, res) => {
    try 
    {
        const services = await Service.find();          // fetching services
        res.json(services);
    } 
    catch (error) 
    {
        res.status(500).json({ message: "Error fetching services", error });
    }
});

module.exports = router;
