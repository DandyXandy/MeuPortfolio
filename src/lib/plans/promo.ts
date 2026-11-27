// =====================================================================
// CAMPANHA PROMOCIONAL — para a próxima campanha, edite SÓ este arquivo
// (e os textos do namespace "promo" em src/messages/*.json se o tema
// mudar). O preço normal continua em PLANS.priceFrom (data.ts).
//
// Todas as datas são no horário de Lima (America/Lima, UTC-5, sem
// horário de verão), por isso o "-05:00" no fim.
//
// Para desligar antes da hora: coloque em `endsAt` uma data que já passou.
// =====================================================================
import type { PlanId } from './data';

export const PROMO = {
  id: 'navidad-2026',

  // Depois deste instante a promo some sozinha e ficam só os preços normais.
  endsAt: '2026-12-15T23:59:59-05:00',

  // Dia antes do qual o site fica pronto se o cliente cumprir o prazo.
  readyBy: '2026-12-24',

  // Presente em todos os planos: 1 página/seção de campanha (valor em soles).
  giftValue: 60,

  // price: preço promocional em soles.
  // confirmBy: último dia pra confirmar E mandar o material pra ficar pronto
  // antes de `readyBy`. Passada essa data, a promessa some só daquele plano.
  plans: {
    institutional: { price: 590, confirmBy: '2026-12-12' },
    catalog: { price: 640, confirmBy: '2026-12-10' },
    'ecommerce-whatsapp': { price: 1060, confirmBy: '2026-12-05' },
    'ecommerce-gateway': { price: 1280, confirmBy: '2026-12-01' },
  } satisfies Record<PlanId, { price: number; confirmBy: string }>,

  // Vagas: número fixo, editado À MÃO. Só ligue se for um limite de verdade.
  showSlots: false,
  slots: 0,
} as const;

/** Último segundo do dia informado (AAAA-MM-DD), no horário de Lima. */
export function endOfDayLima(day: string) {
  return `${day}T23:59:59-05:00`;
}

// Compara instantes absolutos, então o resultado é o mesmo em qualquer fuso
// em que o servidor ou o celular do visitante esteja.
export function isBeforeDeadline(deadline: string, now: Date) {
  return now.getTime() <= Date.parse(deadline);
}

export function isPromoActive(now: Date) {
  return isBeforeDeadline(PROMO.endsAt, now);
}

/** "2026-12-15" -> "15/12" (es/pt) ou "Dec 15" (en), sem depender de fuso. */
export function formatPromoDay(day: string, locale: string) {
  const [year, month, date] = day.split('-').map(Number);
  if (locale === 'en') {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(year, month - 1, date)));
  }
  return `${String(date).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
}
