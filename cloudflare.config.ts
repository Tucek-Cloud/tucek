import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'tucek',
    compatibilityDate: '2026-12-17',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    domains: ['tucekautoservis.cz', 'www.tucekautoservis.cz'],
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
