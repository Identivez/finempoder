// ruta: backend/test/health.e2e.test.ts
import request from 'supertest';
import { describe, it, expect } from 'vitest';
import { makeApp } from '../src/app.js';
import { loadEnv } from '../src/config/env.js';

describe('GET /api/v1/health', () => {
  it('responde 200 OK con ok:true', async () => {
    const env = loadEnv();
    const app = makeApp(env);
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
