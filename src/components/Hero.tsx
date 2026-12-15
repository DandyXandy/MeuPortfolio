'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/profile';

const badges = ['Java', 'Spring Boot', 'React', 'React Native', 'Next.js', 'PostgreSQL'];

export default function Hero() {
  const t = useTranslations('hero');
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-grid-lines bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_75%)]" />
      <div className="absolute inset-0 bg-radial-fade" />

      <motion.div
        className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-azure/20 blur-[100px]"
        animate={reduceMotion ? undefined : { y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-16 bottom-16 h-80 w-80 rounded-full bg-magenta/20 blur-[110px]"
        animate={reduceMotion ? undefined : { y: [0, -30, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* SEO/velocidad (2026-12-14): el eyebrow, el H1 y el tagline se
            dibujan VISIBLES desde el HTML del servidor; solo se mueven (y),
            sin opacity:0. Con opacity:0 el texto principal (el elemento LCP)
            esperaba al JavaScript: LCP 3,8 s en celular y la captura de
            Google salía vacía. */}
        <motion.p
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest2 text-violet-light"
        >
          {t('eyebrow')}
        </motion.p>

        <motion.h1
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="text-aurora-gradient font-display text-5xl font-semibold leading-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {t('headlineName')}
        </motion.h1>

        <motion.p
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-mist/70 sm:text-lg"
        >
          {t('tagline')}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mx-auto mt-4 flex max-w-xl items-center justify-center gap-2 text-sm text-mist/50"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-light" aria-hidden="true" />
          {t('availability')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#projetos"
            className="w-full rounded-full bg-aurora-gradient px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-105 sm:w-auto"
          >
            {t('ctaPrimary')}
          </a>
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-mist transition-colors hover:border-violet-light hover:text-violet-light sm:w-auto"
          >
            {t('ctaSecondary')}
          </a>
          <a
            href="#contato"
            className="w-full px-4 py-3.5 text-sm font-semibold text-mist/70 transition-colors hover:text-mist sm:w-auto"
          >
            {t('ctaTertiary')}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-6 flex items-center justify-center gap-3"
        >
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-mist/60 transition-colors hover:border-violet-light/40 hover:text-violet-light"
          >
            <Github size={16} />
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-mist/60 transition-colors hover:border-violet-light/40 hover:text-violet-light"
          >
            <Linkedin size={16} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] text-mist/60"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-mist/50"
      >
        <span className="text-[10px] uppercase tracking-widest2">{t('scroll')}</span>
        <ChevronDown size={18} className="text-violet-light" />
      </motion.div>
    </section>
  );
}
