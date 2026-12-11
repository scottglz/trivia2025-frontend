import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
   const env = loadEnv(mode, '.', '');
   return {
      plugins: [
         react(),
         tailwindcss()
      ],
      server: {
         proxy: {
            '/api': {
               target: env.API_PROXY_TARGET || 'https://api.trivia.thatpagethere.com',
               changeOrigin: true,
               // The backend refuses POST/PUT from browser origins other than the frontend's, so
               // don't forward localhost's Origin header.
               configure: (proxy) => {
                  proxy.on('proxyReq', (proxyReq) => proxyReq.removeHeader('origin'));
               }
            }
         }
      }
   };
});
