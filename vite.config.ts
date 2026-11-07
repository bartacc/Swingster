import { defineConfig, loadEnv } from 'vite';

// Spotify no longer accepts "localhost" redirect URIs, so the dev server runs on the loopback IP.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: { host: '127.0.0.1', port: 5173, strictPort: true },
    preview: { host: '127.0.0.1', port: 5173, strictPort: true },
    // Only the public Client ID reaches the browser; the secret is used by scripts/ alone.
    define: {
      __SPOTIFY_CLIENT_ID__: JSON.stringify(env.SPOTIFY_CLIENT_ID ?? ''),
    },
  };
});
