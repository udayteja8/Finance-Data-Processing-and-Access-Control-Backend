const mongoose = require("mongoose");

//function to connect MongoDB
const connectDB = async () => {
  try {
    //connect using URI from .env
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error.message);

    //stop server if DB fails
    process.exit(1);
  }
};

module.exports = connectDB;