const express = require("express");
const cors = require("cors");
require("dotenv").config();



// Database connection
const Db = require('./Db');
const app = express();


app.use(cors({ origin: ["https://coachckc.com","http://localhost:3000"], credentials: true }));
// app.use(cors());
app.use(express.json());

// Connect DB
Db();

//for training
const trainingRoute = require("./routes/trainingRoute");
app.use("/api/trainings", trainingRoute);

//for softskills
const softSkillsRoute = require("./routes/softskills");
app.use("/api/softskills", softSkillsRoute);

//for trainingPageOverview
const trainingPageRoutes = require("./routes/trainingPageRoutes");
app.use("/api/training-page", trainingPageRoutes);

//for service page
const services = require("./routes/serviceRoute");
app.use("/api/services", services);

//for carousel 
const carouselRoutes =require( "./routes/carouselRoutes");
app.use("/api/carousel", carouselRoutes);

//for servicebar 
const servicebarRoutes =require( "./routes/servicebarRoute");
app.use("/api/servicebar", servicebarRoutes);

//for trainingBar 
const trainingProgram =require("./routes/trainingProgram");
app.use("/api/trainingprogram", trainingProgram);

//to contact me
const contactRoutes=require( "./routes/contactRoutes")
app.use('/api', contactRoutes);

 //for payment 
 const paymentRoutes = require("./routes/paymentRoutes");
app.use("/api/payment", paymentRoutes);


const port = 8000;
app.listen(port, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${port}`);
});

