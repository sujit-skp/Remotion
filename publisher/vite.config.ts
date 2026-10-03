import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The UI lives in web/ and is built into dist/web, which the server serves on port 4000.
// `npm run dev:web` runs it on 5173 with hot reload, sending /api to the server.
export default defineConfig({
  root: 'web',
  plugins: [react(), tailwindcss()],
  build: { outDir: '../dist/web', emptyOutDir: true },
  server: { port: 5173, proxy: { '/api': 'http://localhost:4000' } },
});
