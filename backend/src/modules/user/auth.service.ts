// ruta: backend/src/modules/user/auth.service.ts
import bcrypt from 'bcryptjs';
import jwt, { type Secret, type SignOptions } from 'jsonwebtoken';
import { UserModel } from './user.model.js';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

interface SignArgs {
  userId: string;
  tokenVersion: number;
  accessSecret: string;
  refreshSecret: string;
  accessTtl: string;   // ej. "10m" o número en segundos
  refreshTtl: string;  // ej. "7d" o número en segundos
}

const signJwt = (
  payload: object,
  secret: Secret,
  expiresIn: string | number
): string => {
  const opts: SignOptions = { expiresIn: expiresIn as SignOptions['expiresIn'] };
  return jwt.sign(payload as any, secret, opts);
};

export const signTokens = ({
  userId,
  tokenVersion,
  accessSecret,
  refreshSecret,
  accessTtl,
  refreshTtl
}: SignArgs): TokenPair => {
  const accessToken = signJwt(
    { sub: userId, tv: tokenVersion, type: 'access' },
    accessSecret as Secret,
    accessTtl
  );
  const refreshToken = signJwt(
    { sub: userId, tv: tokenVersion, type: 'refresh' },
    refreshSecret as Secret,
    refreshTtl
  );
  return { accessToken, refreshToken };
};

export const registerUser = async (email: string, password: string, name?: string) => {
  const existing = await UserModel.findOne({ email });
  if (existing) {
    const err: any = new Error('Email already registered');
    err.status = 409;
    throw err;
  }
  const hash = await bcrypt.hash(password, 10);
  const user = await UserModel.create({ email, passwordHash: hash, name });
  return user;
};

export const verifyUser = async (email: string, password: string) => {
  const user = await UserModel.findOne({ email });
  if (!user) {
    const err: any = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    const err: any = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }
  return user;
};

export const bumpTokenVersion = async (userId: string) => {
  await UserModel.updateOne({ _id: userId }, { $inc: { tokenVersion: 1 } });
};
