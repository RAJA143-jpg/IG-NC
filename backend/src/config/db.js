import mongoose from "mongoose";

export async function connectDB(uri) {
  if (!uri) {
    console.warn("MONGODB_URI not configured. Running without DB connection.");
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
}
