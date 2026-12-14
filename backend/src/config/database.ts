import mongoose from "mongoose";
import { env } from "./env.js";
import {
  startFreebaseConnector,
  type FreebaseConnectorHandle,
} from "./freebaseConnector.js";

let listenersRegistered = false;
let connectorHandle: FreebaseConnectorHandle | null = null;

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
  registerConnectionListeners();

  if (env.FREEBASE_ENABLED) {
    const dbName =
      env.FREEBASE_DB_NAME?.trim() || env.FREEBASE_NAMESPACE!.trim();

    connectorHandle = await startFreebaseConnector({
      tunnelUrl: env.FREEBASE_TUNNEL_URL,
      port: env.FREEBASE_PORT,
    });

    const loopbackUri = `mongodb://127.0.0.1:${env.FREEBASE_PORT}/${encodeURIComponent(dbName)}`;

    try {
      await mongoose.connect(loopbackUri, {
        user: "freebase",
        pass: env.FREEBASE_API_KEY,
        authMechanism: "PLAIN",
        authSource: "$external",
        tls: false,
        directConnection: true,
        serverSelectionTimeoutMS: 15_000,
      });
      console.log(
        `Connected to Freebase MongoDB database "${mongoose.connection.name}"`
      );
      return;
    } catch (error) {
      console.error("Freebase MongoDB initial connection failed.");
      await connectorHandle.stop().catch(() => undefined);
      connectorHandle = null;
      throw error;
    }
  }

  if (!env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured in environment variables.");
  }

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

export async function disconnectDatabase(): Promise<void> {
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  } finally {
    if (connectorHandle) {
      await connectorHandle.stop();
      connectorHandle = null;
    }
  }
}
