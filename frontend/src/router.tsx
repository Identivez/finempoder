// ruta: frontend/src/router.tsx
import { createBrowserRouter, Navigate } from 'react-router-dom';
import AppLayout from './ui/AppLayout';
import { PresupuestoPage } from './routes/PresupuestoPage';
import { AhorroPage } from './routes/AhorroPage';
import { InversionPage } from './routes/InversionPage';
import LoginPage from './routes/LoginPage';
import RequireAuth from './auth/RequireAuth';

export const router = createBrowserRouter([
  // Ruta pública (sin layout)
  { path: '/login', element: <LoginPage /> },

  // Rutas con layout
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/presupuesto" replace /> },
      {
        element: <RequireAuth />, // todo lo de abajo requiere sesión
        children: [
          { path: 'presupuesto', element: <PresupuestoPage /> },
          { path: 'ahorro', element: <AhorroPage /> },
          { path: 'inversion', element: <InversionPage /> }
        ]
      }
    ]
  },

  // Fallback
  { path: '*', element: <Navigate to="/" replace /> }
]);
