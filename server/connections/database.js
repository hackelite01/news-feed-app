const mongoose = require("mongoose");

// MongoDB connection string - connects to local MongoDB
const MONGODB_URI = "mongodb://localhost:27017/news-feed-app";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;
