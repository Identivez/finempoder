// ruta: backend/src/routes/index.ts
import { Router } from 'express';
import { makeAuthRouter } from '../modules/user/auth.routes.js';
export const makeApiRouter = (env) => {
    const r = Router();
    r.use('/auth', makeAuthRouter({
        accessSecret: env.JWT_ACCESS_SECRET,
        refreshSecret: env.JWT_REFRESH_SECRET,
        accessTtl: env.JWT_ACCESS_TTL,
        refreshTtl: env.JWT_REFRESH_TTL
    }));
    return r;
};
