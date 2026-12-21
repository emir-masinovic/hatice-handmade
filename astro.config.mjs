import { defineConfig } from 'astro/config';
import site from './src/data/site.json' with { type: 'json' };

export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  site: site.url || process.env.CF_PAGES_URL || undefined,
  trailingSlash: 'always',
});
