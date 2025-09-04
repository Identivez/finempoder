// ruta: backend/src/config/env.ts
import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  MONGO_URI: z.string().url().default('mongodb://127.0.0.1:27017/finempoder'),
  JWT_ACCESS_SECRET: z.string().min(16).default('change-me-access-secret'),
  JWT_REFRESH_SECRET: z.string().min(16).default('change-me-refresh-secret'),
  JWT_ACCESS_TTL: z.string().default('10m'),
  JWT_REFRESH_TTL: z.string().default('7d'),
  FRONTEND_ORIGIN: z.string().default('http://localhost:5173')
});

export type Env = z.infer<typeof EnvSchema>;

export const loadEnv = (): Env => {
  // Permite variables de entorno del sistema sin dotenv (puedes agregar dotenv si lo prefieres)
  const parsed = EnvSchema.safeParse(process.env);
  if (!parsed.success) {
    // Muestra errores pero no bloquea para levantar /health sin DB
    console.error('Config error:', parsed.error.flatten().fieldErrors);
    throw new Error('Invalid environment variables');
  }
  return parsed.data;
};
