import { defineConfig } from 'astro/config';

export default defineConfig({
  outDir: './docs',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
