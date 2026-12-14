import type { CookieOptions } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "../../../config/env.js";

export const AUTH_COOKIE_NAME = "minta_token";
export const AUTH_COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const JWT_EXPIRES_IN = "7d";
const JWT_ALGORITHM = "HS256" as const;

export function getAuthCookieOptions(): CookieOptions {
  const isProduction = env.NODE_ENV === "production";

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  };
}

export function signAuthToken(userId: string): string {
  return jwt.sign({}, env.JWT_SECRET, {
    algorithm: JWT_ALGORITHM,
    expiresIn: JWT_EXPIRES_IN,
    subject: userId,
  });
}

export function verifyAuthToken(token: string): JwtPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET, {
    algorithms: [JWT_ALGORITHM],
  });

  if (typeof decoded === "string") {
    throw new Error("Invalid token payload");
  }

  return decoded;
}
