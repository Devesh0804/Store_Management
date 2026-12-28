import mongoose, { Connection } from "mongoose";
import dotenv from 'dotenv'
dotenv.config()




const connectDB = async (): Promise<void> => {
  try {

    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is missing in environment variables");
    }

    
    const connection = await mongoose.connect(mongoURI);

    console.log(`MongoDB connected successfully`);
  } catch (error) {
    console.error("MongoDB Connection Failed:", error);
    throw error;
  }
};


export default connectDB;
