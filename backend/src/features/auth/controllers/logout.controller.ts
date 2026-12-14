import type { Request, Response } from "express";
import { AUTH_COOKIE_NAME, getAuthCookieOptions } from "../utils/authCookie.js";

export function logoutController(_req: Request, res: Response): void {
  res.clearCookie(AUTH_COOKIE_NAME, getAuthCookieOptions());

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
}
