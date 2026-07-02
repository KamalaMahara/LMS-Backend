import mongoose from "mongoose";
import config from "./config.js";

const connectDB=async()=>{
  try{
  await mongoose.connect(config.mongo_url)
  console.log("connected to db")}
  catch(err){
    console.error("Error connecting to MongoDB:", err);
  }
}

export default connectDB;