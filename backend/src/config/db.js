const mongoose = require("mongoose")
console.log("MONGODB_URI", process.env.MONGODB_URI)
async function connectDB(){   
  try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connect successfully✅")
  }
  catch(error){
    console.error("DB connection failed");
    console.error(error.message);
    process.exit(1);
  }
  }

module.exports = connectDB;