const mongoose = require("mongoose");

const trainingbarSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
});

module.exports= mongoose.model("Trainingbardata", trainingbarSchema);
