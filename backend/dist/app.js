// ruta: backend/src/app.ts
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import pinoHttp from 'pino-http';
import { errorHandler } from './middlewares/error.js';
import health from './routes/health.js';
import { makeApiRouter } from './routes/index.js';
import { logger } from './config/logger.js';
export const makeApp = (env) => {
    const app = express();
    // Algunos tipos de pino-http con ESM no exponen call signature en TS.
    // Cast a invocable y pasamos nuestro logger.
    app.use(pinoHttp({ logger }));
    app.use(helmet());
    app.use(cors({ origin: env.FRONTEND_ORIGIN, credentials: true }));
    app.use(express.json({ limit: '100kb' }));
    app.get('/', (_req, res) => res.json({ name: 'FinEmpoder API', version: '0.1.0' }));
    app.use('/api/v1', health);
    app.use('/api/v1', makeApiRouter(env));
    app.use(errorHandler);
    return app;
};
