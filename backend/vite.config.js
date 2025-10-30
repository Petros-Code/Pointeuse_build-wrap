import { defineConfig } from 'vite';
import { resolve } from 'path';

// Build du serveur Express en CommonJS pour compatibilité Passenger
export default defineConfig({
  optimizeDeps: {
    include: ['express']
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        server: resolve(__dirname, 'server.js')
      },
      output: {
        format: 'cjs',
        entryFileNames: '[name].cjs'
      }
    },
    target: 'node18',
    ssr: true,
    minify: false
  }
});


