'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/data/profile';

// `message`: texto inicial propio de la página; sin él, el del portafolio.
export default function FloatingWhatsApp({ message }: { message?: string }) {
  const t = useTranslations('contact');

  return (
    <motion.a
      href={whatsappLink(message ?? t('whatsappMessage'))}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-ink-950 shadow-lg shadow-[#25D366]/30"
      aria-label="WhatsApp"
    >
      <span className="absolute inset-0 -z-10 animate-glow rounded-full bg-[#25D366] blur-md" />
      <MessageCircle size={20} />
      <span className="hidden sm:inline">{t('floatingCta')}</span>
    </motion.a>
  );
}
