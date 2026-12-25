import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['pt', 'en', 'es'],
  defaultLocale: 'pt',
  localePrefix: 'always',
});

// Páginas que existen SOLO en español (búsquedas locales de Piura, sin
// equivalente en pt/en). Lo usan el sitemap, el proxy y el selector de idioma
// para no anunciar ni enlazar versiones que no existen.
export const PIURA_PATH = '/paginas-web-piura';
export const PRIVACY_PATH = '/privacidad';
export const ES_ONLY_PATHS: readonly string[] = [PIURA_PATH, PRIVACY_PATH];

export type Locale = (typeof routing.locales)[number];
