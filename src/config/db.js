import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/courses-db");
    console.log("MongoDB connected");
  } catch (error) {
    console.error("Dont connect", error.message);
    process.exit(1); 
  }
};
