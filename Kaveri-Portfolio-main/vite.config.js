import { fileURLToPath, URL } from 'url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import environment from 'vite-plugin-environment';

export default defineConfig({
  base: './',
  logLevel: 'error',
  plugins: [
    environment('all', { prefix: 'CANISTER_' }),
    environment('all', { prefix: 'DFX_' }),
    environment({ II_URL: 'https://identity.internetcomputer.org/' }),
    react()
  ],
  resolve: {
    alias: [
      { find: /^@\//, replacement: `${fileURLToPath(new URL('./src', import.meta.url))}/` },
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) }
    ],
    dedupe: ['@dfinity/agent']
  },
  css: {
    postcss: './postcss.config.js'
  },
  server: {
    port: 3000
  },
  build: {
    emptyOutDir: true,
    sourcemap: false,
    minify: false
  }
});
