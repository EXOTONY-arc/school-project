import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

const localAdminOnly = {
  name: 'xeofy-local-admin-only',
  configureServer(server) {
    server.middlewares.use('/api/admin', (req, res, next) => {
      let hostname = '';
      try {
        hostname = new URL(`http://${req.headers.host}`).hostname;
      } catch {
        res.statusCode = 404;
        res.end('Not found');
        return;
      }

      const remoteAddress = req.socket.remoteAddress || '';
      const isLoopbackAddress = remoteAddress === '::1'
        || remoteAddress === '127.0.0.1'
        || remoteAddress.startsWith('::ffff:127.0.0.1');
      if (isLoopbackAddress && ['localhost', '127.0.0.1', '::1'].includes(hostname)) return next();
      res.statusCode = 404;
      res.end('Not found');
    });
  },
};

// The proxy keeps the API same-origin in development, so cookies and audio streaming just work.
export default defineConfig({
  plugins: [react(), viteSingleFile(), localAdminOnly],
  publicDir: false,
  build: {
    assetsInlineLimit: 1_000_000,
    cssCodeSplit: false,
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: { '/api': 'http://localhost:4000', '/ai': 'http://localhost:8000' },
  },
});
