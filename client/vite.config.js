import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const api = 'http://localhost:5000';

// Same port, API proxy and output folder as the previous Create React App setup.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000, proxy: { '/Commandes': api, '/Clients': api } },
  build: { outDir: 'build' },
});
