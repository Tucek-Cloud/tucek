import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'autoservis-tucek',
    compatibilityDate: '2026-12-17',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    env: {
      ASSETS: bindings.assets(),
    },
    assets: {
      notFoundHandling: '404-page',
    },
    observability: {
      enabled: true,
    },
  },
});
