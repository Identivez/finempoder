// ruta: frontend/src/auth/tokenManager.ts
// Almacén mínimo de tokens en memoria (no persiste al cerrar pestaña)
// Ofrece suscripción para actualizar Axios o UI cuando cambien
type Listener = () => void;

let accessToken: string | null = null;
let refreshToken: string | null = null;
const listeners = new Set<Listener>();

export const tokenManager = {
  getAccess: () => accessToken,
  getRefresh: () => refreshToken,
  setTokens: (access: string, refresh: string) => {
    accessToken = access;
    refreshToken = refresh;
    listeners.forEach((l) => l());
  },
  clear: () => {
    accessToken = null;
    refreshToken = null;
    listeners.forEach((l) => l());
  },
  subscribe: (fn: Listener) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }
};
