import { app } from "./app.js";
import { connectDatabase } from "./config/database.js";
import { env } from "./config/env.js";

async function startServer(): Promise<void> {
  try {
    await connectDatabase();

    app.listen(env.PORT, () => {
      console.log(
        `MINTA API server listening on port ${env.PORT} (${env.NODE_ENV})`
      );
    });
  } catch (error) {
    console.error(
      "Server startup aborted: unable to establish MongoDB connection.",
      error
    );
    process.exit(1);
  }
}

void startServer();
