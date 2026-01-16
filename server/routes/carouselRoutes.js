const express =require("express");
const Carousel=require( "../schema/Carousel");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const slides = await Carousel.find();
        res.json(slides);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports= router;
