import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { ArrowRight, ArrowUpRight, Clock, MessageCircle } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { PIURA_PATH } from '@/i18n/routing';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { profile, whatsappLink } from '@/data/profile';
import {
  DELIVERY_FROM,
  MAINTENANCE_FROM,
  PLANS,
  PRICE_FROM,
  formatSoles,
  type PlanId,
} from '@/lib/plans/data';
import { SITE_URL, pageMetadata } from '@/lib/site';

// Página de venta para búsquedas locales ("páginas web en Piura"). Existe solo
// en español (ver ES_ONLY_PATHS), por eso los textos están aquí y no en
// src/messages. Precios y plazos salen de src/lib/plans/data.ts.
// Sin animación de entrada en los textos: el contenido se ve sin esperar al JS.

const PAGE_URL = `${SITE_URL}/es${PIURA_PATH}`;
const TITLE = `Páginas web en Piura desde ${formatSoles(PRICE_FROM)} | Dandy Digital`;
const DESCRIPTION = `Páginas web, catálogos y tiendas online para negocios de Piura. Precios publicados, entrega desde ${DELIVERY_FROM} días y trato directo con quien la hace. Escríbeme.`;
const WHATSAPP_MESSAGE =
  'Hola Dandy, vi tu página de webs en Piura y quiero una para mi negocio.';

const PLAN_USES: Record<PlanId, string> = {
  institutional: 'Presenta tu negocio: qué haces, dónde estás y cómo contactarte.',
  catalog: 'Muestra hasta 30 productos con foto y precio, con consulta por WhatsApp.',
  'ecommerce-whatsapp': 'Tu cliente arma su carrito y te manda el pedido por WhatsApp.',
  'ecommerce-gateway': 'Cobras en línea desde la misma página.',
};

const PROBLEMS = [
  'Respondes el mismo precio veinte veces al día.',
  'Tu carta o tu lista de productos es una foto que ya no se lee bien.',
  'Alguien busca tu negocio en Google y no encuentra nada tuyo.',
];

const STEPS = [
  {
    title: 'Me escribes',
    text: 'Me cuentas qué vendes y qué necesitas. Te digo qué plan te conviene y cuánto cuesta.',
  },
  {
    title: 'Empezamos con el 50%',
    text: 'Pagas por Yape, Plin o transferencia, y me envías tus textos, fotos y logo.',
  },
  {
    title: 'La revisas',
    text: 'Te paso un enlace para que la veas en tu celular y me pidas cambios.',
  },
  {
    title: 'Se publica',
    text: 'Pagas el 50% restante y tu página sale con tu dominio. Tienes 15 días de garantía para corregir errores.',
  },
];

// Solo ejemplos que no son de negocios ajenos: una tienda inventada y un
// proyecto propio, siempre con su etiqueta.
const EXAMPLES = [
  {
    name: 'Casa Merengue',
    label: 'Demo, tienda ficticia',
    text: 'Un catálogo digital con productos, precios y WhatsApp.',
    cta: 'Ver la demo',
    url: 'https://casamerengue.vercel.app',
  },
  {
    name: 'ONYRAK',
    label: 'Proyecto propio',
    text: 'Mi tienda online, con carrito y pago en línea.',
    cta: 'Ver la tienda',
    url: 'https://onyrak.com',
  },
];

const FAQ = [
  {
    q: '¿Voy a salir primero en Google?',
    a: 'Nadie puede garantizarte el primer lugar, y desconfía de quien te lo prometa. Lo que sí hago es dejar tu página lista para que Google la encuentre y la entienda. La posición depende también de tu competencia, de tus reseñas y del tiempo.',
  },
  {
    q: '¿Qué pago después del primer año?',
    a: `La renovación del dominio. Si prefieres no preocuparte, el mantenimiento Básico cuesta desde S/${MAINTENANCE_FROM} al mes e incluye hosting, renovación del dominio .com y pequeños ajustes de texto e imagen.`,
  },
  {
    q: '¿Puedo cambiar precios y productos yo mismo?',
    a: 'En los dos planes E-commerce, sí: tienen panel administrativo. En el Catálogo Digital los cambios los hago yo, con el plan de mantenimiento.',
  },
  {
    q: 'No tengo fotos ni textos. ¿Igual podemos empezar?',
    a: 'Sí, escríbeme. Vemos juntos qué tienes y qué falta. El plazo de entrega empieza cuando el material está completo.',
  },
  {
    q: '¿Atiendes fuera de la ciudad de Piura?',
    a: 'Sí. Puedo trabajar con negocios de Sullana, Paita, Talara y del resto del Perú por WhatsApp y videollamada.',
  },
];

// Sin dirección ni reseñas: solo datos reales.
const SERVICE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Páginas web en Piura',
  serviceType: 'Diseño y desarrollo de páginas web',
  description: DESCRIPTION,
  url: PAGE_URL,
  areaServed: { '@type': 'City', name: 'Piura', addressCountry: 'PE' },
  provider: {
    '@type': 'Organization',
    name: 'Dandy Digital',
    url: PAGE_URL,
    founder: { '@type': 'Person', name: profile.professionalName, url: SITE_URL },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'es') notFound();

  const base = pageMetadata('es', PIURA_PATH, TITLE, DESCRIPTION);
  const images = [{ ...base.openGraph.images[0], url: `${PAGE_URL}/opengraph-image`, alt: 'Páginas web en Piura · Dandy Digital' }];

  return {
    ...base,
    title: { absolute: TITLE },
    // Sin hreflang: no hay versión en otros idiomas.
    alternates: { canonical: PAGE_URL },
    openGraph: { ...base.openGraph, siteName: 'Dandy Digital', title: TITLE, images },
    twitter: { ...base.twitter, title: TITLE, images },
  };
}

function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-105 sm:w-auto"
    >
      <MessageCircle size={18} aria-hidden />
      Escríbeme por WhatsApp
    </a>
  );
}

const H2 = 'font-display text-2xl font-semibold text-mist sm:text-3xl';

export default async function PiuraPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== 'es') notFound();

  const t = await getTranslations({ locale, namespace: 'plans' });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />
      <Navbar />
      <main className="relative bg-ink pb-28 pt-32">
        <div className="absolute inset-x-0 top-0 h-[640px] bg-grid-lines bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_top,black_0%,transparent_70%)]" />

        <div className="relative mx-auto max-w-5xl space-y-24 px-6 lg:px-10">
          <section>
            <p className="mb-4 text-sm font-semibold text-violet-light">Dandy Digital · Piura</p>
            <h1 className="max-w-3xl text-balance font-display text-4xl font-semibold leading-tight text-mist sm:text-5xl">
              Páginas web en Piura para negocios que venden por WhatsApp
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist/70">
              Tus clientes ven qué vendes, cuánto cuesta y dónde estás, y te escriben con el pedido
              claro. Desde {formatSoles(PRICE_FROM)}, con el plazo acordado antes de empezar.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton />
              <a
                href="#precios"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-mist transition-colors hover:border-violet-light hover:text-violet-light sm:w-auto"
              >
                Ver precios
              </a>
            </div>
          </section>

          <section>
            <h2 className={H2}>¿Te pasa esto?</h2>
            <ul className="mt-6 max-w-2xl divide-y divide-white/10 border-y border-white/10">
              {PROBLEMS.map((problem) => (
                <li key={problem} className="py-4 text-mist/80">
                  {problem}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-2xl leading-relaxed text-mist/70">
              Una página web ordena todo eso en un solo enlace. Lo pones en tu Facebook, en tu
              Instagram y en tu estado de WhatsApp.
            </p>
          </section>

          <section id="precios" className="scroll-mt-28">
            <h2 className={H2}>¿Cuánto cuesta una página web en Piura?</h2>
            <p className="mt-3 text-mist/70">
              Conmigo, desde {formatSoles(PRICE_FROM)}. Estos son los cuatro planes:
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-mist">
                    {t(`items.${plan.id}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist/70">{PLAN_USES[plan.id]}</p>
                  <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 pt-6">
                    <p className="text-sm text-mist/70">
                      Desde{' '}
                      <span className="font-display text-2xl font-semibold text-mist">
                        {formatSoles(plan.priceFrom)}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5 text-sm text-mist/70">
                      <Clock size={14} className="text-violet-light" aria-hidden />
                      {t('delivery', { days: plan.deliveryDays })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-mist/70">
              Los días cuentan desde que me envías textos, fotos y logo. Todos los planes incluyen
              diseño para celular, hasta 5 páginas o secciones, botón de WhatsApp, Google Maps, tus
              redes, formulario de contacto y el dominio .com del primer año.
            </p>
            <Link
              href="/planos"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-violet-light hover:text-mist"
            >
              Comparar los planes en detalle
              <ArrowRight size={16} aria-hidden />
            </Link>
          </section>

          <section>
            <h2 className={H2}>Cómo trabajamos</h2>
            <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="font-display text-2xl font-semibold text-violet-light" aria-hidden>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-mist">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-mist/70">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className={H2}>Mira cómo quedan</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {EXAMPLES.map((example) => (
                <a
                  key={example.name}
                  href={example.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-violet-light/40"
                >
                  <p className="text-xs text-mist/60">{example.label}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-mist">
                    {example.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist/70">{example.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-violet-light">
                    {example.cta}
                    <ArrowUpRight size={15} aria-hidden />
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section className="grid gap-12 sm:grid-cols-2">
            <div>
              <h2 className={H2}>Una página rápida también es buena atención</h2>
              <p className="mt-4 leading-relaxed text-mist/70">
                Muchos de tus clientes van a entrar desde el celular y con datos. Por eso cuido la
                velocidad: la portada de este sitio sacó 100 de 100 en rendimiento en la prueba de
                Google para celulares (PageSpeed, 15 de diciembre de 2026).
              </p>
            </div>
            <div>
              <h2 className={H2}>Quién la hace</h2>
              <p className="mt-4 leading-relaxed text-mist/70">
                Soy Dandy Abadie. Vivo en Piura, estudio Ingeniería de Sistemas en la UTP y hago
                páginas web para negocios. Hablas conmigo desde el primer mensaje hasta la entrega.
              </p>
            </div>
          </section>

          <section>
            <h2 className={H2}>Preguntas frecuentes</h2>
            <div className="mt-6 max-w-3xl divide-y divide-white/10 border-y border-white/10">
              {FAQ.map((item) => (
                <div key={item.q} className="py-6">
                  <h3 className="font-semibold text-mist">{item.q}</h3>
                  <p className="mt-2 leading-relaxed text-mist/70">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-aurora-gradient-soft p-8 sm:p-12">
            <h2 className={H2}>Cuéntame qué vendes</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-mist/80">
              Escríbeme con el nombre de tu negocio y qué te gustaría que haga tu página. Te
              respondo con el plan que te conviene y su precio.
            </p>
            <div className="mt-8">
              <WhatsAppButton />
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp message={WHATSAPP_MESSAGE} />
    </>
  );
}
