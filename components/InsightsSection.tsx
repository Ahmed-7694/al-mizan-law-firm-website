'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, X, CheckCircle2 } from 'lucide-react';
import {
  LEGAL_INSIGHTS,
  SITE_COPY,
  type InsightCategoryId,
  type LegalInsightItem,
  type Locale,
} from '@/lib/content';

interface InsightsSectionProps {
  locale: Locale;
  onDiscussTopic: () => void;
}

export function InsightsSection({ locale, onDiscussTopic }: InsightsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<InsightCategoryId>('all');
  const [activeArticle, setActiveArticle] = useState<LegalInsightItem | null>(null);

  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    if (activeArticle) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [activeArticle]);

  const filteredArticles =
    selectedCategory === 'all'
      ? LEGAL_INSIGHTS
      : LEGAL_INSIGHTS.filter((item) => item.category === selectedCategory);

  return (
    <section id="legal-insights" className="w-full bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <span className="block text-xs font-medium text-secondary tracking-wide">
              {SITE_COPY.insightsSection.kicker[locale]}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight">
              {SITE_COPY.insightsSection.title[locale]}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="text-sm font-medium text-primary hover:text-secondary transition-colors inline-flex items-center gap-1.5 w-fit cursor-pointer"
          >
            <span>{SITE_COPY.insightsSection.browseAll[locale]}</span>
            <ForwardArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={locale === 'ar' ? 'تصنيف المقالات' : 'Filter insights by category'}
          className="flex flex-wrap items-center gap-1.5 p-1 bg-surface-container-low rounded-lg border border-outline-variant/50 w-fit mb-8"
        >
          {SITE_COPY.insightsSection.filters.map((filter) => {
            const isSelected = selectedCategory === filter.id;
            return (
              <button
                key={filter.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(filter.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-surface-container-lowest text-primary shadow-xs font-semibold'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {filter.label[locale]}
              </button>
            );
          })}
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/40 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col cursor-pointer group"
            >
              <div className="aspect-[16/10] bg-surface-container relative overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.imageAlt[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                <div className="space-y-3">
                  {/* Unboxed typographic metadata (zero-pill compliance) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
                    <span className="font-medium text-secondary">
                      {article.categoryLabel[locale]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date[locale]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime[locale]}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-primary leading-snug group-hover:text-secondary transition-colors">
                    {article.title[locale]}
                  </h3>

                  <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-2">
                    {article.excerpt[locale]}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary group-hover:text-primary transition-colors">
                  <span>{SITE_COPY.insightsSection.readArticle[locale]}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-primary/55 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveArticle(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
          >
            <motion.article
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface-container-lowest w-full max-w-3xl rounded-xl shadow-2xl border border-outline-variant/60 overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="relative h-52 sm:h-64 w-full bg-primary-container shrink-0">
                <Image
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label={locale === 'ar' ? 'إغلاق المقال' : 'Close article'}
                  className="absolute top-4 end-4 w-9 h-9 rounded-lg bg-black/45 text-white hover:bg-black/65 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 inset-x-6 text-white space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-secondary-fixed-dim font-medium">
                    <span>{activeArticle.categoryLabel[locale]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeArticle.date[locale]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeArticle.readTime[locale]}</span>
                  </div>
                  <h3 id="article-modal-title" className="text-xl sm:text-2xl font-semibold leading-snug">
                    {activeArticle.title[locale]}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-6 overflow-y-auto">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-outline-variant/50 text-sm">
                  <div>
                    <p className="font-semibold text-primary">{activeArticle.author[locale]}</p>
                    <p className="text-xs text-on-surface-variant">
                      {activeArticle.authorRole[locale]}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-base text-on-surface leading-relaxed">
                  {activeArticle.paragraphs[locale].map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="bg-surface-container-low rounded-lg p-5 border border-outline-variant/50 space-y-3">
                  <h4 className="text-sm font-semibold text-secondary">
                    {SITE_COPY.insightsSection.takeawaysHeading[locale]}
                  </h4>
                  <ul className="space-y-2">
                    {activeArticle.takeaways[locale].map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-on-surface-variant"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-secondary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant/50 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2.5 rounded text-sm font-medium text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  {locale === 'ar' ? 'إغلاق' : 'Close'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    onDiscussTopic();
                  }}
                  className="bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container px-5 py-2.5 rounded text-sm font-medium transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{SITE_COPY.insightsSection.consultArticleCta[locale]}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
