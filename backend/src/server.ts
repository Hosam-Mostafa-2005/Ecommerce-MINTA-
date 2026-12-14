import { app } from "./app.js";
import { connectDatabase, disconnectDatabase } from "./config/database.js";
import { env } from "./config/env.js";

async function startServer(): Promise<void> {
  try {
    await connectDatabase();

    const server = app.listen(env.PORT, () => {
      console.log(
        `MINTA API server listening on port ${env.PORT} (${env.NODE_ENV})`
      );
    });

    const shutdown = async (signal: string) => {
      console.log(`Received ${signal}; shutting down gracefully...`);
      server.close(async () => {
        await disconnectDatabase();
        process.exit(0);
      });
    };

    process.once("SIGINT", () => void shutdown("SIGINT"));
    process.once("SIGTERM", () => void shutdown("SIGTERM"));
  } catch (error) {
    console.error(
      "Server startup aborted: unable to establish MongoDB connection.",
      error
    );
    await disconnectDatabase().catch(() => undefined);
    process.exit(1);
  }
}

void startServer();
