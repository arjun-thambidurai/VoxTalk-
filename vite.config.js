import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createTtsMiddleware } from './server/ttsHandler.js';

function voxtalkTtsPlugin() {
  return {
    name: 'voxtalk-tts-api',
    configureServer(server) {
      const mode = server.config.mode || 'development';
      const env = loadEnv(mode, process.cwd(), '');
      server.middlewares.use(
        createTtsMiddleware((key) => process.env[key] ?? env[key])
      );
    },
    configurePreviewServer(server) {
      const env = loadEnv('production', process.cwd(), '');
      server.middlewares.use(
        createTtsMiddleware((key) => process.env[key] ?? env[key])
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), voxtalkTtsPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/scheduler')) {
            return 'react-vendor';
          }
          if (id.includes('/src/lib/liquid-glass/')) {
            return 'liquid-glass';
          }
          return undefined;
        },
      },
    },
  },
});
