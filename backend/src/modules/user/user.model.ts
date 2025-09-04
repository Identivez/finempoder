// ruta: backend/src/modules/user/user.model.ts
import { Schema, model } from 'mongoose';

export interface User {
  _id: string;
  email: string;
  passwordHash: string;
  name?: string;
  tokenVersion: number; // para invalidar refresh tokens antiguos
}

const userSchema = new Schema<User>(
  {
    email: { type: String, unique: true, index: true, required: true },
    passwordHash: { type: String, required: true },
    name: { type: String },
    tokenVersion: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const UserModel = model<User>('User', userSchema);
