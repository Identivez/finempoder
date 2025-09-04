// ruta: backend/src/modules/user/auth.controller.ts
import type { Request, Response } from 'express';
import { LoginSchema, RegisterSchema } from './auth.schema.js';
import { bumpTokenVersion, registerUser, signTokens, verifyUser } from './auth.service.js';

export const makeAuthController = (cfg: {
  accessSecret: string;
  refreshSecret: string;
  accessTtl: string;
  refreshTtl: string;
}) => {
  const register = async (req: Request, res: Response) => {
    const dto = RegisterSchema.parse(req.body);
    const user = await registerUser(dto.email, dto.password, dto.name);
    const tokens = signTokens({
      userId: user._id.toString(),
      tokenVersion: user.tokenVersion,
      accessSecret: cfg.accessSecret,
      refreshSecret: cfg.refreshSecret,
      accessTtl: cfg.accessTtl,
      refreshTtl: cfg.refreshTtl
    });
    return res.status(201).json({ user: { id: user._id, email: user.email, name: user.name }, ...tokens });
  };

  const login = async (req: Request, res: Response) => {
    const dto = LoginSchema.parse(req.body);
    const user = await verifyUser(dto.email, dto.password);
    const tokens = signTokens({
      userId: user._id.toString(),
      tokenVersion: user.tokenVersion,
      accessSecret: cfg.accessSecret,
      refreshSecret: cfg.refreshSecret,
      accessTtl: cfg.accessTtl,
      refreshTtl: cfg.refreshTtl
    });
    return res.json({ user: { id: user._id, email: user.email, name: user.name }, ...tokens });
  };

  const refresh = async (req: Request, res: Response) => {
    const token = (req.headers.authorization ?? '').replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try {
      const payload = (await import('jsonwebtoken')).default.verify(token, cfg.refreshSecret) as any;
      if (payload.type !== 'refresh') return res.status(401).json({ error: 'Unauthorized' });
      const { default: mongoose } = await import('mongoose');
      const user = await mongoose.model('User').findById(payload.sub);
      if (!user) return res.status(401).json({ error: 'Unauthorized' });
      if (payload.tv !== user.tokenVersion) return res.status(401).json({ error: 'Unauthorized' });
      const tokens = signTokens({
        userId: user._id.toString(),
        tokenVersion: user.tokenVersion,
        accessSecret: cfg.accessSecret,
        refreshSecret: cfg.refreshSecret,
        accessTtl: cfg.accessTtl,
        refreshTtl: cfg.refreshTtl
      });
      return res.json(tokens);
    } catch {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  };

  const logout = async (req: Request, res: Response) => {
    const userId = (req as any).userId as string;
    await bumpTokenVersion(userId);
    return res.status(204).send();
  };

  const me = async (req: Request, res: Response) => {
    const userId = (req as any).userId as string;
    return res.json({ id: userId });
  };

  return { register, login, refresh, logout, me };
};
