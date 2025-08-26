require('dotenv').config();

const mongoose = require("mongoose");
const MONGODB_URI = process.env.MONGODB_URI;
const connectDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Database connected successfully");

    } catch (error) {
        console.log("Database connection error", error.message);
    }

}
module.exports = connectDB;