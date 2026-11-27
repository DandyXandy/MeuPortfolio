import { getLocale, getTranslations } from 'next-intl/server';
import { Gift, MessageCircle, TreePine } from 'lucide-react';
import { whatsappLink } from '@/data/profile';
import { formatSoles, type PlanId } from '@/lib/plans/data';
import {
  PROMO,
  endOfDayLima,
  formatPromoDay,
  isBeforeDeadline,
  isPromoActive,
} from '@/lib/plans/promo';
import PromoGate from './PromoGate';

// Bloco de preço de um plano em /planos. `fallback` é exatamente o que a
// página já mostrava antes da campanha — é o que volta quando ela acaba.
export default async function PlanPromo({
  planId,
  priceFrom,
  fallback,
  compact = false,
}: {
  planId: PlanId;
  priceFrom: number;
  fallback: React.ReactNode;
  compact?: boolean;
}) {
  const now = new Date();
  if (!isPromoActive(now)) return <>{fallback}</>;

  const t = await getTranslations('promo');
  const tPlans = await getTranslations('plans');
  const locale = await getLocale();
  const offer = PROMO.plans[planId];
  const deadline = endOfDayLima(offer.confirmBy);
  const message = t('planMessage', { plan: tPlans(`items.${planId}.title`) });
  const textSize = compact ? 'text-xs' : 'text-sm';

  return (
    <PromoGate until={PROMO.endsAt} initialActive fallback={fallback}>
      <div className={`font-normal ${compact ? 'mb-3 mt-2' : 'mb-3 mt-3'}`}>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 px-2.5 py-0.5 text-[11px] font-semibold text-gold-light">
          <TreePine size={12} aria-hidden />
          {t('badge')}
        </span>

        <p className="mt-2 text-sm text-mist/70">
          <span className="sr-only">{t('normalPrice')} </span>
          <s>{formatSoles(priceFrom)}</s>
        </p>
        <p className="text-xs text-mist/70">
          {tPlans('from')}{' '}
          <span
            className={`block font-display font-semibold text-gold-light ${
              compact ? 'text-xl' : 'text-3xl'
            }`}
          >
            {formatSoles(offer.price)}
          </span>
        </p>

        <p className={`mt-3 flex items-start gap-1.5 text-mist/80 ${textSize}`}>
          <Gift size={14} aria-hidden className="mt-0.5 shrink-0 text-gold-light" />
          {t('gift', { value: formatSoles(PROMO.giftValue) })}
        </p>

        {isBeforeDeadline(deadline, now) && (
          <PromoGate until={deadline} initialActive>
            <p className={`mt-2 leading-relaxed text-mist/70 ${textSize}`}>
              {t('readyBefore', {
                ready: formatPromoDay(PROMO.readyBy, locale),
                date: formatPromoDay(offer.confirmBy, locale),
              })}
            </p>
          </PromoGate>
        )}

        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-gold-gradient font-semibold text-ink-950 transition-transform hover:scale-105 ${
            compact ? 'min-h-[36px] px-3.5 py-2 text-xs' : 'min-h-[48px] w-full px-5 py-3 text-sm'
          }`}
        >
          <MessageCircle size={compact ? 13 : 17} aria-hidden />
          {t('cardCta')}
        </a>
      </div>
    </PromoGate>
  );
}
