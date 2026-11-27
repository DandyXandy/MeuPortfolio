import { getLocale, getTranslations } from 'next-intl/server';
import { ArrowRight, Gift, MessageCircle, TreePine } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { whatsappLink } from '@/data/profile';
import { PLANS, formatSoles } from '@/lib/plans/data';
import { PROMO, formatPromoDay, isPromoActive } from '@/lib/plans/promo';
import PromoGate from './PromoGate';

// Faixa da campanha na home, logo acima da seção de planos. Sem data-aos de
// propósito: um elemento que pode sumir/trocar não deve depender de animação
// de entrada pra ficar visível.
export default async function PromoBanner() {
  const initialActive = isPromoActive(new Date());
  if (!initialActive) return null;

  const t = await getTranslations('promo');
  const locale = await getLocale();
  // "Economize a partir de": a MENOR economia entre os planos, calculada.
  const minSaving = Math.min(...PLANS.map((p) => p.priceFrom - PROMO.plans[p.id].price));
  const until = formatPromoDay(PROMO.endsAt.slice(0, 10), locale);

  return (
    <PromoGate until={PROMO.endsAt} initialActive={initialActive}>
      <aside aria-labelledby="promo-banner-title" className="relative bg-ink px-6 lg:px-10">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-gold/40 bg-ink-900 p-6 sm:p-8">
          <TreePine
            aria-hidden
            strokeWidth={1}
            className="pointer-events-none absolute -right-6 -top-4 h-44 w-44 text-gold/10"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-sm font-semibold text-gold-light">
                <TreePine size={16} aria-hidden />
                {t('name')}
              </p>
              <h2
                id="promo-banner-title"
                className="mt-3 font-display text-2xl font-semibold text-mist sm:text-3xl"
              >
                {t('bannerTitle')}
              </h2>
              <p className="mt-3 flex items-start gap-2.5 text-base text-mist/80">
                <Gift size={18} aria-hidden className="mt-1 shrink-0 text-gold-light" />
                {t('bannerOffer', { amount: formatSoles(minSaving) })}
              </p>
              <p className="mt-2 text-sm text-mist/70">
                {t('validUntil', { date: until })}
                {PROMO.showSlots && PROMO.slots > 0 && ` · ${t('slots', { count: PROMO.slots })}`}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={whatsappLink(t('whatsappMessage'))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-105"
              >
                <MessageCircle size={17} aria-hidden />
                {t('cta')}
              </a>
              <Link
                href="/planos"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-mist transition-colors hover:border-gold/60"
              >
                {t('seePrices')}
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </PromoGate>
  );
}
