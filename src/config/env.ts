import { z } from "zod";
import "dotenv/config";
const envValidationSchema = z.object({
  PORT: z.coerce.number().min(2).default(5000),
  DB_HOST: z.string().min(1),
  DB_NAME: z.string().min(1),
  DB_PASSWORD: z.string().min(3).max(12),
  DB_USER: z.string().min(2),
  DB_PORT: z.coerce.number().min(2).default(5432),
});

export const env = envValidationSchema.parse(process.env);
