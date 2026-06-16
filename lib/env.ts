import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  SESSION_SECRET: z.string().min(32, "SESSION_SECRET doit contenir au moins 32 caractères."),
  ADMIN_EMAIL: z.string().email().transform((email) => email.toLowerCase()),
  APP_URL: z.string().url().default("http://localhost:3000"),
  MAX_UPLOAD_MB: z.coerce.number().int().positive().max(50).default(10),
  UPLOAD_DIR: z.string().min(1).default("uploads")
});

export const env = envSchema.parse(process.env);
