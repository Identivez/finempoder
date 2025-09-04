// ruta: backend/src/app.ts
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import pinoHttp from 'pino-http';
import { errorHandler } from './middlewares/error.js';
import health from './routes/health.js';
import { makeApiRouter } from './routes/index.js';
import type { Env } from './config/env.js';
import { logger } from './config/logger.js';

export const makeApp = (env: Env) => {
  const app = express();

  // pino-http (tipos ESM): cast invocable + logger propio
  app.use((pinoHttp as unknown as (opts?: any) => any)({ logger }));

  // CORS: en dev acepta puertos comunes de Vite (5173–5179) y preview (4173)
  const isDev = env.NODE_ENV !== 'production';
  const allowList = [
    env.FRONTEND_ORIGIN,
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    'http://localhost:5176',
    'http://localhost:5177',
    'http://localhost:5178',
    'http://localhost:5179',
    'http://localhost:4173'
  ].filter(Boolean);

  app.use(
    cors({
      origin: (origin, cb) => {
        if (!origin) return cb(null, true); // curl o misma máquina
        if (isDev && allowList.some((o) => o === origin)) return cb(null, true);
        // En prod, solo el origin exacto del .env
        if (!isDev && origin === env.FRONTEND_ORIGIN) return cb(null, true);
        return cb(new Error(`CORS blocked: ${origin}`));
      },
      credentials: true
    })
  );

  app.use(helmet());
  app.use(express.json({ limit: '100kb' }));

  app.get('/', (_req, res) => res.json({ name: 'FinEmpoder API', version: '0.1.0' }));
  app.use('/api/v1', health);
  app.use('/api/v1', makeApiRouter(env));

  app.use(errorHandler);

  return app;
};
