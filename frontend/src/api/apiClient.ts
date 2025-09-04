// ruta: frontend/src/api/apiClient.ts
import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { tokenManager } from '../auth/tokenManager';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE ?? 'http://localhost:3000',
  withCredentials: false // usamos Authorization header, no cookies
});

// ––– Request: añade Authorization si hay access token –––
api.interceptors.request.use((config) => {
  const token = tokenManager.getAccess();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ––– Respuesta: refresh automático en 401 (una sola vez) –––
let isRefreshing = false;
let pendingQueue: { resolve: (v?: unknown) => void; reject: (e: any) => void; config: AxiosRequestConfig }[] = [];

const processQueue = (error: any, token?: string) => {
  pendingQueue.forEach(({ resolve, reject, config }) => {
    if (error) {
      reject(error);
    } else {
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      resolve(api(config));
    }
  });
  pendingQueue = [];
};

api.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config;
    const status = error.response?.status;

    // Si no es 401 o no hay refresh disponible, propaga el error
    if (status !== 401 || !original) return Promise.reject(error);

    const refresh = tokenManager.getRefresh();
    if (!refresh) return Promise.reject(error);

    if (isRefreshing) {
      // Cola las solicitudes mientras se renueva
      return new Promise((resolve, reject) => {
        pendingQueue.push({ resolve, reject, config: original });
      });
    }

    isRefreshing = true;
    try {
      const resp = await axios.post(
        `${api.defaults.baseURL}/api/v1/auth/refresh`,
        undefined,
        { headers: { Authorization: `Bearer ${refresh}` } }
      );
      const { accessToken, refreshToken } = resp.data as { accessToken: string; refreshToken: string };
      tokenManager.setTokens(accessToken, refreshToken);

      // Reintenta lo pendiente con el nuevo token
      processQueue(null, accessToken);

      // Reintenta la solicitud original
      if (original.headers) {
        original.headers.Authorization = `Bearer ${accessToken}`;
      }
      return api(original);
    } catch (err) {
      // Falló el refresh: limpia y rechaza todo
      tokenManager.clear();
      processQueue(err);
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
