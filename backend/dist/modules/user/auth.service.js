// ruta: backend/src/modules/user/auth.service.ts
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from './user.model.js';
const signJwt = (payload, secret, expiresIn) => {
    const opts = { expiresIn: expiresIn };
    return jwt.sign(payload, secret, opts);
};
export const signTokens = ({ userId, tokenVersion, accessSecret, refreshSecret, accessTtl, refreshTtl }) => {
    const accessToken = signJwt({ sub: userId, tv: tokenVersion, type: 'access' }, accessSecret, accessTtl);
    const refreshToken = signJwt({ sub: userId, tv: tokenVersion, type: 'refresh' }, refreshSecret, refreshTtl);
    return { accessToken, refreshToken };
};
export const registerUser = async (email, password, name) => {
    const existing = await UserModel.findOne({ email });
    if (existing) {
        const err = new Error('Email already registered');
        err.status = 409;
        throw err;
    }
    const hash = await bcrypt.hash(password, 10);
    const user = await UserModel.create({ email, passwordHash: hash, name });
    return user;
};
export const verifyUser = async (email, password) => {
    const user = await UserModel.findOne({ email });
    if (!user) {
        const err = new Error('Invalid credentials');
        err.status = 401;
        throw err;
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
        const err = new Error('Invalid credentials');
        err.status = 401;
        throw err;
    }
    return user;
};
export const bumpTokenVersion = async (userId) => {
    await UserModel.updateOne({ _id: userId }, { $inc: { tokenVersion: 1 } });
};
