import type { MetadataRoute } from 'next';
import { ES_ONLY_PATHS, routing } from '@/i18n/routing';
import { featuredProjects } from '@/data/projects';
import { SITE_URL } from '@/lib/site';

// Rutas públicas indexables. Quedan afuera a propósito:
// - /projeto/[token]: privada (robots index:false; sus tokens nunca
//   deben aparecer en un sitemap público);
// - /continuar-projeto: formulario de quien ya es cliente (noindex).
const STATIC_PATHS = ['', '/planos', '/solicitar-projeto'];

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudyPaths = featuredProjects
    .filter((p) => p.caseStudy)
    .map((p) => `/projects/${p.caseStudy}`);

  const paths = [...STATIC_PATHS, ...caseStudyPaths];

  const localized = paths.flatMap((path) =>
    // Sin lastModified/changeFrequency/priority: Google ignora
    // changefreq y priority, y un lastmod = fecha del build (todas iguales)
    // no es verdadero. Mejor no mandarlo que mandarlo falso.
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
    }))
  );

  return [...localized, ...ES_ONLY_PATHS.map((path) => ({ url: `${SITE_URL}/es${path}` }))];
}
