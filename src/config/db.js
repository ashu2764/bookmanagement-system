import mongoose from "mongoose";

export async function connectDatabase(mongoUri) {
  if (!mongoUri) {
    throw new Error("MONGODB_URI is not set");
  }
  
   await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB");

  
}


