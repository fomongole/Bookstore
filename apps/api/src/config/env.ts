import dotenv from 'dotenv';
import path from 'path';
import { z } from 'zod';

// Resolve relative to this file, not process.cwd() — Turborepo can invoke
// `pnpm dev` from different working directories depending on how it's run,
// so a cwd-relative path would be fragile. __dirname is always reliable.
dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters long'),
  JWT_EXPIRES_IN: z.string().default('7d'),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error('❌ Invalid environment variables:', parsedEnv.error.flatten().fieldErrors);
  throw new Error('Invalid environment variables — check the messages above and fix your .env file.');
}

export const env = parsedEnv.data;