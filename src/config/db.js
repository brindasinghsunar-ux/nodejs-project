const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const mongodb_uri = process.env.MONGODB_URI;

const connectDB = async () => {
  try {
    if (!mongodb_uri) {
      throw new Error("MONGODB_URI is not defined in .env");
    }

    const conn = await mongoose.connect(mongodb_uri);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1); // stop app if DB fails
  }
};

module.exports = connectDB;