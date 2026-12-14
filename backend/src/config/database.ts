import mongoose from "mongoose";
import { env } from "./env.js";

let listenersRegistered = false;

function registerConnectionListeners(): void {
  if (listenersRegistered) return;
  listenersRegistered = true;

  mongoose.connection.on("error", (error) => {
    console.error("MongoDB connection error:", error);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected.");
  });
}

export async function connectDatabase(): Promise<void> {
  if (!env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured in environment variables.");
  }

  registerConnectionListeners();

  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log(
      `Connected to MongoDB database "${mongoose.connection.name}"`
    );
  } catch (error) {
    console.error("MongoDB initial connection failed:", error);
    throw error;
  }
}
