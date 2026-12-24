import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import site from './src/data/site.json' with { type: 'json' };

export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  site: site.url || process.env.CF_PAGES_URL || undefined,
  trailingSlash: 'always',
  integrations: [{
    name: 'loomora-dev-checkout',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command === 'dev') {
          injectRoute({
            pattern: '/checkout/',
            entrypoint: new URL('./src/components/commerce/Checkout.astro', import.meta.url),
            prerender: false,
          });
        }
      },
    },
  }],
  vite: {
    resolve: {
      // Resolve the font globs to the selected directories before Vite expands them.
      alias: {
        '@selected-serif': fileURLToPath(new URL(`./src/assets/fonts/${site.typography.serif}`, import.meta.url)),
        '@selected-sans': fileURLToPath(new URL(`./src/assets/fonts/${site.typography.sans}`, import.meta.url)),
      },
    },
  },
});
