// ruta: frontend/src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import { router } from './router';
import { theme } from './theme';import { queryClient } from './queryClient';
import { registerSW } from './pwa/register-sw';
import { AuthProvider } from './auth/AuthProvider';
import ErrorBoundary from './ui/ErrorBoundary';

registerSW();

// (Opcional) ayuda extra: muestra errores globales en consola
window.addEventListener('error', (e) => console.error('[window.error]', e.error || e));
window.addEventListener('unhandledrejection', (e) => console.error('[unhandledrejection]', e.reason));

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ErrorBoundary>
            <RouterProvider router={router} />
          </ErrorBoundary>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </React.StrictMode>
);
