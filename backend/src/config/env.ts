import "dotenv/config";
import { z } from "zod";

const booleanFlagSchema = z
  .enum(["true", "false"])
  .optional()
  .transform((val) => val === "true");

const envSchema = z
  .object({
    PORT: z.coerce.number().int().positive().default(5000),
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),
    FRONTEND_URL: z
      .string()
      .default("http://localhost:5173")
      .transform((val) =>
        val
          .split(",")
          .map((item) => item.trim().replace(/\/+$/, ""))
          .filter(Boolean)
          .join(",")
      )
      .refine(
        (val) =>
          val.length > 0 &&
          val.split(",").every((origin) => {
            try {
              const parsedUrl = new URL(origin);
              return (
                parsedUrl.protocol === "http:" ||
                parsedUrl.protocol === "https:"
              );
            } catch {
              return false;
            }
          }),
        { message: "FRONTEND_URL must contain valid http(s) origin URL(s)" }
      ),
    MONGODB_URI: z.string().optional(),
    JWT_SECRET: z.string().min(1, "JWT_SECRET is required"),
    FREEBASE_ENABLED: booleanFlagSchema,
    FREEBASE_API_KEY: z.string().optional(),
    FREEBASE_NAMESPACE: z.string().optional(),
    FREEBASE_DB_NAME: z.string().optional(),
    FREEBASE_TUNNEL_URL: z
      .string()
      .url()
      .default("wss://freebase.cloud/api/mongo-tunnel"),
    FREEBASE_PORT: z.coerce.number().int().min(1024).max(65535).default(17017),
  })
  .superRefine((data, ctx) => {
    if (data.FREEBASE_ENABLED) {
      if (!data.FREEBASE_API_KEY?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["FREEBASE_API_KEY"],
          message: "FREEBASE_API_KEY is required when FREEBASE_ENABLED=true",
        });
      }
      if (!data.FREEBASE_NAMESPACE?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["FREEBASE_NAMESPACE"],
          message: "FREEBASE_NAMESPACE is required when FREEBASE_ENABLED=true",
        });
      }
    } else if (!data.MONGODB_URI?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["MONGODB_URI"],
        message: "MONGODB_URI is required when FREEBASE_ENABLED is false",
      });
    }
  });

function loadEnv() {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    console.error(
      "Invalid environment configuration:",
      parsed.error.flatten().fieldErrors
    );
    process.exit(1);
    throw new Error("Invalid environment configuration");
  }

  return parsed.data;
}

export const env = loadEnv();
