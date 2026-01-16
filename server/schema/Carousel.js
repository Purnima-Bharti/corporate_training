const mongoose =require("mongoose");

const carouselSchema = new mongoose.Schema({
    title: String,
    subtitle: String,
    description: String,
    image: String, // URL of the image stored in database
});

const carousel= mongoose.model("Carousel", carouselSchema);
module.exports=carousel