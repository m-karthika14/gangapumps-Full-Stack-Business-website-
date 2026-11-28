import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Bundle CommonJS-only packages into the prerender (SSR) build so Node can import them.
  ssr: {
    noExternal: ['react-helmet-async'],
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
