'use client';

import { useEffect, useState } from 'react';
import { isBeforeDeadline } from '@/lib/plans/promo';

// setTimeout estoura acima de ~24,8 dias; reavaliamos em fatias menores.
const MAX_WAIT_MS = 60 * 60 * 1000;

// O servidor manda as duas versões já renderizadas: `children` (com promo) e
// `fallback` (normal). Aqui no navegador só dá pra ESCONDER a promo quando o
// prazo passa — nunca ressuscitar uma que o servidor já considerou encerrada
// (celular com relógio atrasado não traz a promo de volta). Isso cobre página
// em cache/estática e aba aberta atravessando a meia-noite.
export default function PromoGate({
  until,
  initialActive,
  children,
  fallback = null,
}: {
  until: string;
  initialActive: boolean;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const [active, setActive] = useState(initialActive);

  useEffect(() => {
    if (!initialActive) return;
    let timer: ReturnType<typeof setTimeout>;

    function check() {
      const now = new Date();
      if (!isBeforeDeadline(until, now)) {
        setActive(false);
        return;
      }
      const remaining = Date.parse(until) - now.getTime() + 1;
      timer = setTimeout(check, Math.min(remaining, MAX_WAIT_MS));
    }

    // Reconfere ao voltar pra aba: celulares pausam timers em segundo plano.
    function onVisible() {
      if (document.visibilityState !== 'visible') return;
      clearTimeout(timer);
      check();
    }

    timer = setTimeout(check, 0);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [until, initialActive]);

  return <>{active && initialActive ? children : fallback}</>;
}
