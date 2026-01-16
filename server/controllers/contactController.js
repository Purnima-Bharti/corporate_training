// server/controllers/contactController.js
const Contact = require("../schema/Contact");

exports.sendContactMessage = async (req, res) => {
    try {
        const { name, phone, email, message } = req.body;

        if (!name || !phone || !email || !message) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        // Save to database
        const newContact = new Contact({ name, phone, email, message });
        await newContact.save();

        res.status(200).json({
            success: true,
            message: "Message stored successfully in database!",
        });
    } 
    catch (error)
    {
        console.error("Error saving contact message:", error);
        res.status(500).json({
            success: false,
            message: "Server error, unable to store message.",
        });
    }
};
