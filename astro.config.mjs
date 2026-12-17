// @ts-check
import { defineConfig } from 'astro/config';

// Décision 3 (PLAN-MODERNISATION.md, §6) : anglais par défaut à la racine, français sous /fr/.
export default defineConfig({
  site: 'https://yann-disanto.com',
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
