
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB Atlas...");

    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000
    });

    console.log("MongoDB Connected:", conn.connection.host);

  } catch (error) {
    console.log("\n========== MONGODB DEBUG ==========");
    console.log("Error name:", error.name);
    console.log("Error message:", error.message);

    const topology =
      error.reason ??
      error.cause?.reason ??
      error.cause;

    if (topology?.servers) {
      for (const [address, server] of topology.servers) {
        console.log("\nServer:", address);
        console.log("Server type:", server.type);
        console.log("Server error:", server.error?.message);
      }
    }

    console.log("===================================");

    throw error;
  }
};

export default connectDB;
