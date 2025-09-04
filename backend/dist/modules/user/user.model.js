// ruta: backend/src/modules/user/user.model.ts
import { Schema, model } from 'mongoose';
const userSchema = new Schema({
    email: { type: String, unique: true, index: true, required: true },
    passwordHash: { type: String, required: true },
    name: { type: String },
    tokenVersion: { type: Number, default: 0 }
}, { timestamps: true });
export const UserModel = model('User', userSchema);
