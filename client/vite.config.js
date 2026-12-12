import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves project pages at https://<owner>.github.io/<repo>/.
// Derive the base path from GITHUB_REPOSITORY (set automatically in Actions)
// so the same config works locally, for forks, and for user/org sites.
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserSite = repo ? repo.toLowerCase().endsWith('.github.io') : false;
const base = process.env.VITE_BASE_PATH || (repo && !isUserSite ? `/${repo}/` : '/');

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      },
      '/socket.io': {
        target: 'http://localhost:5000',
        ws: true
      }
    }
  }
});
