import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

// `import.meta.url`-based path resolution avoids needing Node @types
// (which would only be a devDep). Vite reads this config file with
// Node, so import.meta.url is valid here.
const rootUrl = (path: string): string =>
  fileURLToPath(new URL(path, import.meta.url));

/**
 * Standalone Vite config for local template development.
 *
 * `pnpm dev` runs at http://localhost:3000 and renders your template
 * with a mock tenant context (see `dev/main.ts` + `dev/mock-tenant.ts`).
 * This is just a preview — the real rendering happens on the platform's
 * Nuxt host (apps/sites), which injects the real tenant via SSR.
 *
 * The mock context lets you iterate on layout + style without needing
 * a backend to call. When you push to GitHub, the platform's webhook
 * syncs your template into apps/sites/templates/<slug>/ on the dev
 * VPS within ~10s, and you can review with real tenant data at
 * https://<slug>.dev.sanidesk.ch/.
 */
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000,
    host: '127.0.0.1',
  },
  resolve: {
    alias: {
      '@template': rootUrl('.'),
    },
  },
  // VITE_TEMPLATE_LOCAL tells @sanidesk/site-kit's createAssetFn() to
  // resolve asset URLs relative to /assets/ (served by this Vite
  // server) instead of the platform's /templates/<slug>/assets/ path.
  define: {
    'import.meta.env.VITE_TEMPLATE_LOCAL': JSON.stringify('true'),
  },
  // Serve files in `assets/` at /assets/ so the helper's local-dev
  // path resolves. Production rendering goes through CDN.
  publicDir: rootUrl('./assets'),
});
