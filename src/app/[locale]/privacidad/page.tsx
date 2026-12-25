import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { profile, mailtoLink, whatsappLink } from '@/data/profile';
import { PRIVACY_PATH } from '@/i18n/routing';
import { SITE_URL, pageMetadata } from '@/lib/site';

// Política de privacidad del sitio y de la app "Dandy Publicador" (Meta exige
// una URL pública para publicarla). Solo en español (ver ES_ONLY_PATHS).
// Si cambia lo que guardan los formularios (src/app/api) o los proveedores,
// hay que actualizar este texto y la fecha.

const PAGE_URL = `${SITE_URL}/es${PRIVACY_PATH}`;
const TITLE = 'Política de privacidad | Dandy Digital';
const DESCRIPTION =
  'Qué datos recibe Dandy Digital por este sitio y por WhatsApp, para qué se usan y cómo pedir que se borren.';
const UPDATED = '25 de diciembre de 2026';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'es') notFound();

  const base = pageMetadata('es', PRIVACY_PATH, TITLE, DESCRIPTION);
  return {
    ...base,
    title: { absolute: TITLE },
    // Sin hreflang: no hay versión en otros idiomas.
    alternates: { canonical: PAGE_URL },
    openGraph: { ...base.openGraph, siteName: 'Dandy Digital', title: TITLE },
    twitter: { ...base.twitter, title: TITLE },
  };
}

const H2 = 'font-display text-xl font-semibold text-mist sm:text-2xl';
const P = 'mt-3 leading-relaxed text-mist/75';
const UL = 'mt-3 list-disc space-y-2 pl-5 leading-relaxed text-mist/75';
const A = 'text-violet-light underline underline-offset-4 hover:text-mist';

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== 'es') notFound();

  return (
    <>
      <Navbar />
      <main className="bg-ink pb-24 pt-32">
        <article className="mx-auto max-w-2xl space-y-12 px-6">
          <header>
            <h1 className="text-balance font-display text-3xl font-semibold leading-tight text-mist sm:text-4xl">
              Política de privacidad
            </h1>
            <p className="mt-4 text-sm text-mist/60">Actualizada el {UPDATED}</p>
            <p className={P}>
              Dandy Digital es el nombre con el que trabajo yo, {profile.fullName}, desde Piura,
              Perú. Aquí explico qué datos recibo, para qué los uso y cómo pedirme que los borre.
            </p>
          </header>

          <section>
            <h2 className={H2}>Qué datos recibo</h2>
            <ul className={UL}>
              <li>
                <strong className="text-mist">Formularios de proyecto:</strong> tu nombre, correo,
                WhatsApp, el nombre de tu negocio y lo que me cuentas sobre tu proyecto (tipo de
                página, plazo, presupuesto y referencias).
              </li>
              <li>
                <strong className="text-mist">WhatsApp, correo y redes sociales:</strong> lo que tú
                me escribes o me envías.
              </li>
              <li>
                <strong className="text-mist">Datos técnicos:</strong> tu dirección IP se usa por un
                momento para frenar envíos repetidos de los formularios. El proveedor de alojamiento
                también registra datos técnicos de las visitas.
              </li>
              <li>
                <strong className="text-mist">En tu navegador:</strong> el sitio puede recordar el
                idioma que elegiste y, si dejas un formulario a medias, guardar el borrador en tu
                propio dispositivo.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={H2}>Para qué los uso</h2>
            <p className={P}>
              Para responderte, preparar tu propuesta y hacer tu proyecto. No vendo tus datos ni los
              entrego a terceros para publicidad.
            </p>
          </section>

          <section>
            <h2 className={H2}>Dónde se guardan</h2>
            <p className={P}>
              Uso servicios que procesan los datos para que el sitio funcione: Vercel (alojamiento),
              Supabase (base de datos de los formularios) y Resend (envío de correos). Sus servidores
              pueden estar fuera del Perú. Los mensajes de WhatsApp, Facebook e Instagram pasan por
              Meta, que tiene su propia política de privacidad.
            </p>
            <p className={P}>
              Conservo los datos mientras los necesite para atenderte o para cumplir una obligación
              legal, o hasta que me pidas borrarlos.
            </p>
          </section>

          <section>
            <h2 className={H2}>La aplicación Dandy Publicador</h2>
            <p className={P}>
              Es una herramienta interna que uso para publicar mis propios textos, imágenes y videos
              en la página de Facebook y en la cuenta de Instagram de Dandy Digital.
            </p>
            <ul className={UL}>
              <li>Solo la uso yo. No ofrece inicio de sesión ni se conecta a cuentas de otras personas.</li>
              <li>No recopila, guarda ni comparte datos de quienes siguen, visitan o comentan esas páginas.</li>
              <li>
                Solo guarda mis publicaciones y el registro de cuándo salieron.
              </li>
            </ul>
          </section>

          <section id="eliminar-datos" className="scroll-mt-28">
            <h2 className={H2}>Cómo pedir que borre tus datos</h2>
            <p className={P}>
              Escríbeme por{' '}
              <a
                className={A}
                href={whatsappLink('Hola Dandy, quiero que borres mis datos.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp ({profile.whatsappDisplay})
              </a>{' '}
              o por{' '}
              <a className={A} href={mailtoLink()}>
                correo
              </a>{' '}
              desde el mismo número o correo que me diste. Te confirmo cuando estén borrados. También
              puedes pedirme ver tus datos, corregirlos u oponerte a que los use, como reconoce la Ley
              N.º 29733 de Protección de Datos Personales del Perú.
            </p>
          </section>

          <section>
            <h2 className={H2}>Cambios</h2>
            <p className={P}>
              Si cambio algo importante, actualizo esta página y la fecha de arriba.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
