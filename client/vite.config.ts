import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Permintaan ke /reviews diteruskan ke backend Express (port 3000),
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/reviews': 'http://localhost:3000',
    },
  },
});