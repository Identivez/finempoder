// ruta: backend/src/modules/user/auth.schema.ts
import { z } from 'zod';
export const RegisterSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    name: z.string().min(2).max(80).optional()
});
export const LoginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8)
});
