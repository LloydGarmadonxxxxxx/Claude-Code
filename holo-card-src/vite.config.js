import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  define: { __BUILD__: JSON.stringify(new Date(Date.now() - 8 * 3600e3).toISOString().slice(5, 16).replace('T', ' ')) },
  build: { target: 'es2020', chunkSizeWarningLimit: 4000 },
  optimizeDeps: { exclude: ['@huggingface/transformers'] }
});
