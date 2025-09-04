// ruta: backend/src/db/mongoose.ts
import mongoose from 'mongoose';
import { logger } from '../config/logger.js';
export const connectMongo = async (uri) => {
    try {
        await mongoose.connect(uri);
        logger.info('MongoDB conectado');
    }
    catch (err) {
        logger.error({ err }, 'Error conectando a MongoDB');
        throw err;
    }
};
