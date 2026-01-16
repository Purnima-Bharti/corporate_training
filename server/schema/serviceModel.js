const mongoose =require("mongoose");

const servicebarSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
});

// creating and exporting the schema
module.exports= mongoose.model("Servicebardata", servicebarSchema,"Servicebardata");
