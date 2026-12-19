import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // framer-motion + lenis + react ≈ 160 kB gzip; a single cached bundle is fine for a one-page site.
  build: { chunkSizeWarningLimit: 600 },
});
