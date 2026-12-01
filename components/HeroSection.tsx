'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ShieldCheck, Scale, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import { IMAGES, SITE_COPY, type Locale } from '@/lib/content';

interface HeroSectionProps {
  locale: Locale;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ locale, onNavigate }: HeroSectionProps) {
  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const getTrustIcon = (icon: 'shield' | 'scale' | 'clock') => {
    switch (icon) {
      case 'shield':
        return <ShieldCheck className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />;
      case 'scale':
        return <Scale className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />;
      case 'clock':
        return <Clock className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <section id="hero" className="w-full bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Primary Editorial Content */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-0.5 bg-secondary shrink-0" aria-hidden="true" />
              <span className="text-sm font-medium text-secondary tracking-wide">
                {SITE_COPY.hero.eyebrow[locale]}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-semibold text-primary leading-[1.2] tracking-tight text-balance">
              {SITE_COPY.hero.headline[locale]}
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
              {SITE_COPY.hero.subheadline[locale]}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#consultation-form"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('consultation-form');
                }}
                className="bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container px-6 py-3.5 rounded text-sm font-medium transition-colors duration-150 shadow-sm inline-flex items-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                <span>{SITE_COPY.hero.primaryCta[locale]}</span>
                <ForwardArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#practice-areas"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('practice-areas');
                }}
                className="bg-surface-container-low text-primary hover:bg-surface-container px-6 py-3.5 rounded text-sm font-medium transition-colors duration-150 border border-outline-variant/60 inline-flex items-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{SITE_COPY.hero.secondaryCta[locale]}</span>
              </a>
            </div>

            {/* 3 Trust Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {SITE_COPY.hero.trustCards.map((card) => (
                <div
                  key={card.icon}
                  className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/40 shadow-xs flex items-center gap-3"
                >
                  {getTrustIcon(card.icon)}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-primary truncate">
                      {card.title[locale]}
                    </p>
                    <p className="text-xs text-on-surface-variant truncate">
                      {card.subtitle[locale]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right/Left Visual Carrier */}
          <motion.div
            initial={{ opacity: 0.92, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="rounded-xl overflow-hidden shadow-xl bg-primary-container aspect-[4/5] relative">
              <Image
                src={IMAGES.heroBoardroom}
                alt={SITE_COPY.hero.imageAlt[locale]}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            {/* Representation Efficiency Card */}
            <div className="bg-surface-container-lowest p-5 sm:p-6 rounded-xl shadow-lg border border-outline-variant/40 -mt-14 mx-4 sm:mx-6 relative z-10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-secondary">
                    {SITE_COPY.hero.efficiencyCard.label[locale]}
                  </p>
                  <p className="text-xl sm:text-2xl font-semibold text-primary tabular-nums mt-0.5">
                    {SITE_COPY.hero.efficiencyCard.metric[locale]}
                  </p>
                </div>

                {/* CSS Conic-Gradient Progress Ring (Zero custom SVG) */}
                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background:
                      'conic-gradient(#7b580d 0% 98%, rgba(123, 88, 13, 0.16) 98% 100%)',
                  }}
                >
                  <div className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center">
                    <span className="text-[11px] font-semibold text-secondary tabular-nums">
                      {locale === 'ar' ? '٩٨٪' : '98%'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
