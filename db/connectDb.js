import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const connectDb = async () => {
  try {
    await mongoose.connect(MONGO_URI).then(() => {
      console.log("Connected to Mongodb Database");
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
export default connectDb;
