import { defineConfig } from 'vite';

// The admin dashboard is a separate app with its own root, port and build output, so it never ships with
// (or is reachable from) the player app. Run it with `npm run admin`.
export default defineConfig({
  root: 'admin',
  server: { host: '127.0.0.1', port: 5175, strictPort: true },
  preview: { host: '127.0.0.1', port: 5175, strictPort: true },
  build: { outDir: '../dist-admin', emptyOutDir: true },
});
