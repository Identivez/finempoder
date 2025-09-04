// ruta: frontend/src/auth/AuthProvider.tsx
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi, type User } from '../api/authApi';
import { tokenManager } from './tokenManager';

type AuthState = {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthCtx = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { user, accessToken, refreshToken } = await authApi.login(email, password);
      tokenManager.setTokens(accessToken, refreshToken);
      setUser(user);
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name?: string) => {
    setLoading(true);
    try {
      const { user, accessToken, refreshToken } = await authApi.register(email, password, name);
      tokenManager.setTokens(accessToken, refreshToken);
      setUser(user);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch { /* noop */ }
    tokenManager.clear();
    setUser(null);
  };

  // Si deseas “rehidratar” sesión al recargar (no persistimos tokens por seguridad):
  // aquí podríamos intentar authApi.me() si tuviéramos refresh persistido.
  useEffect(() => {
    const unsub = tokenManager.subscribe(async () => {
      // Si se refrescan tokens y no hay user, intenta poblarlo con /me (opcional)
      if (!user && tokenManager.getAccess()) {
        try {
          const u = await authApi.me();
          setUser(u);
        } catch {
          // tokens inválidos
        }
      }
    });
    return unsub;
  }, [user]);

  const value = useMemo(() => ({ user, isLoading, login, register, logout }), [user, isLoading]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
};
