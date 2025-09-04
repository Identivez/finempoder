// ruta: backend/src/middlewares/auth.ts
import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface JwtPayload {
  sub: string; // userId
  tv: number;  // tokenVersion
  type: 'access' | 'refresh';
}

export const requireAuth = (accessSecret: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const auth = req.headers.authorization ?? '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try {
      const payload = jwt.verify(token, accessSecret) as JwtPayload;
      if (payload.type !== 'access') return res.status(401).json({ error: 'Unauthorized' });
      (req as any).userId = payload.sub;
      (req as any).tokenVersion = payload.tv;
      next();
    } catch {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  };
};
