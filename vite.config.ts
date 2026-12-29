import { defineConfig, loadEnv, type Plugin } from 'vite';

// The admin dashboard (admin/, run with `npm run admin`) lives in this folder but is a separate app: the
// player's dev server refuses to serve it, and the player's build doesn't include it.
const hideAdmin: Plugin = {
  name: 'hide-admin',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (/^\/admin(?:[/?#.]|$)/.test((req as { url?: string }).url ?? '')) {
        res.statusCode = 404;
        res.end('Not found');
        return;
      }
      next();
    });
  },
};

// Spotify no longer accepts "localhost" redirect URIs, so the dev server runs on the loopback IP.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    // GitHub Pages serves a project site under /<repo>/; the deploy workflow passes that path in BASE_PATH.
    base: env.BASE_PATH || '/',
    plugins: [hideAdmin],
    server: { host: '127.0.0.1', port: 5173, strictPort: true },
    preview: { host: '127.0.0.1', port: 5173, strictPort: true },
    // Two pages: the game, and the album finder at explore/.
    build: { rollupOptions: { input: ['index.html', 'explore/index.html'] } },
    // Only the public Client ID reaches the browser; the secret is used by scripts/ alone.
    define: {
      __SPOTIFY_CLIENT_ID__: JSON.stringify(env.SPOTIFY_CLIENT_ID ?? ''),
    },
    // `npm run test:coverage` measures the player (src/) and the admin dashboard (admin/) and writes coverage/; CI shows the summary on PRs.
    test: {
      coverage: {
        provider: 'v8',
        include: ['src/**/*.ts', 'admin/**/*.ts'],
        // The song batch files are researched data, not logic: counting them would only dilute the numbers.
        exclude: ['**/*.test.ts', '**/*.d.ts', 'src/data/songs-*.ts'],
        reporter: ['text', 'json-summary', 'json', 'html'],
        reportOnFailure: true,
      },
    },
  };
});
