const mongoose =require('mongoose');

async function mongoConnect() {
   try{
      await mongoose.connect("mongodb+srv://cancodit_db_user:wQXc9xLzA4XoQ6nI@cluster0.ay9mvbh.mongodb.net/mydata?retryWrites=true&w=majority&appName=Cluster0");
      console.log("mongoDb is connected");

   }
   catch(error){
    console.log("error not connect"+ error);
    process.exit(1);

   }
   

}
module.exports=mongoConnect;