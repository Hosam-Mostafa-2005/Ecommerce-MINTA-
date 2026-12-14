import cookieParser from "cookie-parser";
import cors from "cors";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import mongoose from "mongoose";
import { env } from "./config/env.js";
import { authRouter } from "./features/auth/routes/auth.routes.js";
import { orderRouter } from "./features/orders/routes/order.routes.js";
import { healthRouter } from "./routes/health.routes.js";

interface HttpError extends Error {
  statusCode?: number;
  status?: number;
  code?: number;
  type?: string;
}

const PRODUCTION_FRONTEND_ORIGIN =
  "https://naqla-ecommerce-34au5elyo-hosso1.vercel.app";

const allowedOrigins = new Set<string>(
  env.FRONTEND_URL.split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean)
);

allowedOrigins.add(PRODUCTION_FRONTEND_ORIGIN);

if (env.NODE_ENV !== "production") {
  allowedOrigins.add("http://localhost:5173");
}

export const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/orders", orderRouter);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use(
  (err: HttpError, _req: Request, res: Response, _next: NextFunction) => {
    if (err.type === "entity.parse.failed") {
      res.status(400).json({
        success: false,
        message: "Invalid JSON payload",
      });
      return;
    }

    if (err.code === 11000) {
      res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
      return;
    }

    if (err instanceof mongoose.Error.ValidationError) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
      });
      return;
    }

    const statusCode =
      typeof err.statusCode === "number" && err.statusCode >= 400
        ? err.statusCode
        : 500;

    if (statusCode >= 500) {
      console.error("Unhandled server error:", err);
    }

    res.status(statusCode).json({
      success: false,
      message: statusCode >= 500 ? "Internal server error" : err.message,
      ...(env.NODE_ENV === "development" && statusCode >= 500 && err.stack
        ? { stack: err.stack }
        : {}),
    });
  }
);
