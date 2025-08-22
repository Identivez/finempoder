// ruta: frontend/scripts/build-sw.mjs
import { generateSW } from 'workbox-build';

const run = async () => {
  const { count, size, warnings } = await generateSW({
    globDirectory: 'dist',
    globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,json,woff,woff2}'],
    swDest: 'dist/sw.js',
    clientsClaim: true,
    skipWaiting: true,
    navigateFallback: '/index.html',
    runtimeCaching: [
      {
        // API (ajusta dominio/ruta según tu backend)
        urlPattern: ({url}) => url.origin === self.location.origin && url.pathname.startsWith('/api/'),
        handler: 'NetworkFirst',
        options: {
          cacheName: 'api-cache',
          networkTimeoutSeconds: 3,
          expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 }, // 1 día
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      {
        // Imágenes
        urlPattern: ({request}) => request.destination === 'image',
        handler: 'CacheFirst',
        options: {
          cacheName: 'image-cache',
          expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 }, // 30 días
          cacheableResponse: { statuses: [0, 200] },
        },
      },
    ],
  });

  warnings.forEach((w) => console.warn('workbox warning:', w));
  console.log(`✅ Service Worker generado: ${count} archivos precacheados (${size} bytes).`);
};

run().catch((err) => {
  console.error('❌ Error generando SW:', err);
  process.exit(1);
});
