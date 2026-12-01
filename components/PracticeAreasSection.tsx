'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building2,
  Scale,
  Briefcase,
  Copyright,
  FileCheck2,
  ArrowLeft,
  ArrowRight,
  X,
  CheckCircle2,
} from 'lucide-react';
import {
  PRACTICE_AREAS,
  SITE_COPY,
  type Locale,
  type PracticeAreaId,
  type PracticeAreaItem,
} from '@/lib/content';

interface PracticeAreasSectionProps {
  locale: Locale;
  onSelectForConsultation: (areaId: PracticeAreaId) => void;
}

export function PracticeAreasSection({
  locale,
  onSelectForConsultation,
}: PracticeAreasSectionProps) {
  const [activeArea, setActiveArea] = useState<PracticeAreaItem | null>(null);
  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArea(null);
      }
    };
    if (activeArea) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [activeArea]);

  const renderIcon = (name: PracticeAreaItem['iconName']) => {
    const cls = 'w-6 h-6 text-primary-container shrink-0';
    switch (name) {
      case 'building':
        return <Building2 className={cls} aria-hidden="true" />;
      case 'scale':
        return <Scale className={cls} aria-hidden="true" />;
      case 'badge':
        return <Briefcase className={cls} aria-hidden="true" />;
      case 'copyright':
        return <Copyright className={cls} aria-hidden="true" />;
      case 'policy':
        return <FileCheck2 className={cls} aria-hidden="true" />;
    }
  };

  return (
    <section id="practice-areas" className="w-full bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <span className="block text-xs font-medium text-secondary tracking-wide">
              {SITE_COPY.practiceSection.kicker[locale]}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight">
              {SITE_COPY.practiceSection.title[locale]}
            </h2>
          </div>
          <p className="text-base text-on-surface-variant max-w-md leading-relaxed">
            {SITE_COPY.practiceSection.description[locale]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRACTICE_AREAS.map((area) => (
            <article
              key={area.id}
              className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/40 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-semibold text-secondary tabular-nums">
                    {area.number}
                  </span>
                  {renderIcon(area.iconName)}
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-primary">
                  {area.title[locale]}
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  {area.summary[locale]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveArea(area)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-secondary transition-colors w-fit cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary rounded"
              >
                <span>{SITE_COPY.practiceSection.viewDetails[locale]}</span>
                <ForwardArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          ))}

          {/* Bespoke Consultation Card */}
          <div className="bg-primary-container text-on-primary rounded-xl p-6 shadow-md flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="block text-xs font-medium text-secondary-fixed-dim">
                {SITE_COPY.practiceSection.customCard.kicker[locale]}
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-on-primary">
                {SITE_COPY.practiceSection.customCard.title[locale]}
              </h3>
              <p className="text-base text-on-primary-container leading-relaxed">
                {SITE_COPY.practiceSection.customCard.description[locale]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectForConsultation('advisory')}
              className="bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container px-5 py-3 rounded text-sm font-medium transition-colors text-center cursor-pointer whitespace-nowrap"
            >
              {SITE_COPY.practiceSection.customCard.cta[locale]}
            </button>
          </div>
        </div>
      </div>

      {/* Practice Area Detail Modal */}
      <AnimatePresence>
        {activeArea && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-primary/55 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveArea(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="practice-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface-container-lowest w-full max-w-2xl rounded-xl shadow-2xl border border-outline-variant/60 overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="bg-primary-container text-on-primary px-6 py-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-lg font-semibold text-secondary-fixed-dim tabular-nums">
                    {activeArea.number}
                  </span>
                  <h3
                    id="practice-modal-title"
                    className="text-xl font-semibold text-on-primary truncate"
                  >
                    {activeArea.title[locale]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArea(null)}
                  aria-label={locale === 'ar' ? 'إغلاق النافذة' : 'Close dialog'}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-on-primary-container hover:text-on-primary hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6 overflow-y-auto">
                <p className="text-base text-on-surface leading-relaxed">
                  {activeArea.overview[locale]}
                </p>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-secondary">
                    {SITE_COPY.practiceSection.modalScopeHeading[locale]}
                  </h4>
                  <ul className="space-y-2.5">
                    {activeArea.deliverables[locale].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-on-surface-variant">
                        <CheckCircle2
                          className="w-4 h-4 text-secondary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-surface-container-low rounded-lg p-4 border border-outline-variant/50 space-y-1.5">
                  <h4 className="text-xs font-semibold text-secondary">
                    {SITE_COPY.practiceSection.modalMatterHeading[locale]}
                  </h4>
                  <p className="text-sm text-primary leading-relaxed">
                    {activeArea.representativeMatter[locale]}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant/50 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveArea(null)}
                  className="px-4 py-2.5 rounded text-sm font-medium text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  {locale === 'ar' ? 'إغلاق' : 'Close'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = activeArea.id;
                    setActiveArea(null);
                    onSelectForConsultation(id);
                  }}
                  className="bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container px-5 py-2.5 rounded text-sm font-medium transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{SITE_COPY.practiceSection.modalCta[locale]}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
