import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    // Compute base so the app works when served from a repo page like
    // https://<user>.github.io/<repo>/ . It can be overridden with VITE_BASE.
    const base = env.VITE_BASE || (env.GITHUB_REPOSITORY ? `/${env.GITHUB_REPOSITORY.split('/')[1]}/` : '/');

    return {
      base,
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        // Avoid inlining secrets into code. Use Vite env variables accessed via `import.meta.env.VITE_GEMINI_API_KEY`.
        'process.env.NODE_ENV': JSON.stringify(env.NODE_ENV)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
