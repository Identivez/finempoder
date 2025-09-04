// ruta: backend/src/modules/user/auth.routes.ts
import { Router } from 'express';
import { makeAuthController } from './auth.controller.js';
import { requireAuth } from '../../middlewares/auth.js';

export const makeAuthRouter = (cfg: {
  accessSecret: string;
  refreshSecret: string;
  accessTtl: string;
  refreshTtl: string;
}) => {
  const r = Router();
  const c = makeAuthController(cfg);

  r.post('/register', c.register);
  r.post('/login', c.login);
  r.post('/refresh', c.refresh);
  r.post('/logout', requireAuth(cfg.accessSecret), c.logout);
  r.get('/me', requireAuth(cfg.accessSecret), c.me);

  return r;
};
