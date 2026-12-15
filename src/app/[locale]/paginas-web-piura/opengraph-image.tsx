import { generateOgImage, ogImageSize, ogImageContentType } from '@/lib/og/generate';
import { PRICE_FROM, formatSoles } from '@/lib/plans/data';

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = 'Páginas web en Piura · Dandy Digital';

export default function Image() {
  return generateOgImage('es', {
    badge: 'Dandy Digital',
    title: 'Páginas web en Piura',
    tagline: `Para negocios que venden por WhatsApp · Desde ${formatSoles(PRICE_FROM)}`,
  });
}
