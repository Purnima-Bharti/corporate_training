const express  =require("express");
const Training =require( "../schema/trainingBarModel");            // model for trainingBar 

const router = express.Router();

// ✅ Get all trainings
router.get("/", async (req, res) => {
    try 
    {
        const trainings = await Training.find();
        res.json(trainings);
    }
    catch (error) 
    {
        res.status(500).json({ message: "Error fetching training programs", error });
    }
});

module.exports= router;
