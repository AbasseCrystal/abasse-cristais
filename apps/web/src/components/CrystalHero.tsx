'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { site } from '@/content/site';
import { useI18n } from '@/i18n/provider';
import { generalMessage } from '@/lib/whatsapp';
import { ArrowIcon, GlobeIcon, WhatsAppIcon } from './icons';
import { WhatsAppLink } from '@/components/WhatsAppLink';

/**
 * A still, line-art crystal — deliberately not a toy to spin or tap. A thin orbit ring with a couple
 * of accent dots nods at a technical diagram rather than a product render.
 */
function CrystalArt() {
  return (
    <div className="absolute inset-0 grid place-items-center lg:pl-[40%]" aria-hidden="true">
      <div className="absolute h-[70%] w-[70%] rounded-full bg-gold-500/15 blur-[110px]" />
      <svg viewBox="0 0 320 360" className="relative h-[52%] max-h-[520px] drop-shadow-[0_0_60px_rgb(224_189_122/0.35)]">
        <defs>
          <linearGradient id="crystalFace" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f5f0e6" />
            <stop offset="1" stopColor="#c9a35c" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="190" r="130" fill="none" stroke="#efd9a8" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx="160" cy="60" r="3" fill="#8fb6e8" />
        <circle cx="286" cy="190" r="3" fill="#efd9a8" fillOpacity="0.7" />
        <g transform="translate(60,70)">
          <polygon points="100,8 160,56 160,178 100,250 40,178 40,56" fill="url(#crystalFace)" opacity="0.28" stroke="#efd9a8" strokeWidth="1.25" />
          <polygon points="100,8 132,56 100,250 68,56" fill="#efd9a8" opacity="0.4" />
          <polygon points="40,56 68,56 100,250 40,178" fill="#c9a35c" opacity="0.38" />
          <polygon points="160,56 132,56 100,250 160,178" fill="#8fb6e8" opacity="0.26" />
        </g>
      </svg>
    </div>
  );
}

export function CrystalHero() {
  const { m, href } = useI18n();
  const h = m.home.hero;

  return (
    <section className="relative min-h-[100svh] select-none overflow-hidden">
      <CrystalArt />

      {/* Text on top; only the buttons capture clicks */}
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-start px-5 pb-16 pt-[calc(46svh+4rem)] sm:px-8 lg:justify-center lg:pb-24 lg:pt-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="eyebrow"
          >
            {m.common.tagline}
          </motion.p>

          <h1 className="mt-5 font-display text-[clamp(2.7rem,min(11.5vw,11svh),5.4rem)] font-medium leading-[0.98] tracking-tight text-pearl">
            {[h.line1, h.line2].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.12em]">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.14em]">
              <motion.span
                className="text-shimmer block italic"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {h.line3}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="mt-5 max-w-lg text-base leading-relaxed text-pearl/70 sm:text-lg"
          >
            {h.text}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="pointer-events-auto mt-7 flex flex-wrap gap-3"
          >
            <Link href={href('/products')} className="btn btn-primary">
              {h.explore} <ArrowIcon />
            </Link>
            <WhatsAppLink message={generalMessage(m)} source="HERO" className="btn btn-ghost">
              <WhatsAppIcon className="h-4 w-4" /> {h.whatsapp}
            </WhatsAppLink>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.1 }}
            className="mt-5 flex items-center gap-2 text-sm text-pearl/60"
          >
            <GlobeIcon className="h-4 w-4 text-gold-300" /> {m.shipping.short}
          </motion.p>
        </div>
      </div>
      <span className="sr-only">{site.name}</span>
    </section>
  );
}
