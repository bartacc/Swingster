import { defineConfig, loadEnv } from 'vite';

// The admin dashboard is a separate app with its own root, port and build output, so it never ships inside
// the player's bundle (or is linked from it). Run it with `npm run admin`.
// The deploy workflow publishes the build next to the player, under <BASE_PATH>admin/ (/Swingster/admin/ on
// GitHub Pages), so a build reads the same BASE_PATH as the player's and adds "admin/" to it.
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    root: 'admin',
    base: command === 'build' ? `${env.BASE_PATH || '/'}admin/` : '/',
    server: { host: '127.0.0.1', port: 5175, strictPort: true },
    preview: { host: '127.0.0.1', port: 5175, strictPort: true },
    build: { outDir: '../dist-admin', emptyOutDir: true },
  };
});
