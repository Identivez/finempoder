// ruta: frontend/src/pwa/register-sw.ts
export const registerSW = () => {
  if (import.meta.env.DEV) return; // no registrar en dev
  if (!('serviceWorker' in navigator)) return;

  (async () => {
    try {
      // Import dinámico: si falla, no rompe la app
      const { Workbox } = await import('workbox-window');
      const wb = new Workbox('/sw.js', { scope: '/' });

      wb.addEventListener('waiting', () => {
        // Forzar actualización al recargar
        wb.messageSW({ type: 'SKIP_WAITING' });
      });

      await wb.register();
      // eslint-disable-next-line no-console
      console.log('[PWA] Service Worker registrado');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('[PWA] No se registró el Service Worker:', err);
    }
  })();
};
