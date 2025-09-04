// ruta: frontend/src/api/authApi.ts
import api from './apiClient';

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export const authApi = {
  async register(email: string, password: string, name?: string): Promise<AuthResponse> {
    const { data } = await api.post('/api/v1/auth/register', { email, password, name });
    return data;
  },
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await api.post('/api/v1/auth/login', { email, password });
    return data;
  },
  async me(): Promise<User> {
    const { data } = await api.get('/api/v1/auth/me');
    return data;
  },
  async logout(): Promise<void> {
    await api.post('/api/v1/auth/logout');
  }
};
