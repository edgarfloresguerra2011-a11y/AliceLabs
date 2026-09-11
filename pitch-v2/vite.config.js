import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths so the build works under a webserver root (Firebase Hosting)
  // AND when opened directly via file:// for local preview.
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Use lower hash size and asset naming for stable inspection
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]'
      }
    }
  },
  server: { port: 5173, host: true }
});
