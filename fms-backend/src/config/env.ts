import { z } from "zod";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const envSchema = z.object({

  DATABASE_URL: z.string().min(1),
  DIRECT_URL: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),
  STORAGE_PROVIDER: z.enum(["local", "cloudinary"]).default("local"),
  LOCAL_UPLOAD_PATH: z.string().default("./uploads"),
  MAX_ATTACHMENT_SIZE_MB: z.coerce.number().default(10),
  PORT: z.coerce.number().default(3001),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables:", parsed.error.format());
  process.exit(1);
}

export const env = parsed.data;
