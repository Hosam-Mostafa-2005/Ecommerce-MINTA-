import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { AUTH_COOKIE_NAME, verifyAuthToken } from "../utils/authCookie.js";

export function authenticateMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const token = req.cookies?.[AUTH_COOKIE_NAME];

  if (typeof token !== "string" || token.trim().length === 0) {
    res.status(401).json({
      success: false,
      message: "Authentication required",
    });
    return;
  }

  try {
    const payload = verifyAuthToken(token);
    const userId = payload.sub;

    if (typeof userId !== "string" || !mongoose.isValidObjectId(userId)) {
      res.status(401).json({
        success: false,
        message: "Invalid authentication token",
      });
      return;
    }

    req.user = { id: userId };
    next();
  } catch {
    res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token",
    });
  }
}
