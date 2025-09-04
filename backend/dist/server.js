// ruta: backend/src/server.ts
import { createServer } from 'http';
import { makeApp } from './app.js';
import { connectMongo } from './db/mongoose.js';
import { loadEnv } from './config/env.js';
import { logger } from './config/logger.js';
const env = loadEnv();
const app = makeApp(env);
const server = createServer(app);
(async () => {
    try {
        await connectMongo(env.MONGO_URI);
    }
    catch (err) {
        logger.warn('Continuando sin DB: endpoints de auth no funcionarán hasta conectar Mongo.');
    }
    server.listen(env.PORT, () => {
        logger.info(`API escuchando en http://localhost:${env.PORT}`);
    });
})();
