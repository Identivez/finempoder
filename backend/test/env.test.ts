// ruta: backend/test/env.test.ts
import { expect, test } from 'vitest';
import { loadEnv } from '../src/config/env.js';

test('env carga con defaults razonables', () => {
  process.env = { ...process.env, PORT: '3000' };
  const env = loadEnv();
  expect(env.PORT).toBe(3000);
  expect(env.JWT_ACCESS_TTL).toBeTypeOf('string');
});
