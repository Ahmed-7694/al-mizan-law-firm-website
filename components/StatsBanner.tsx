'use client';

import { SITE_COPY, type Locale } from '@/lib/content';

interface StatsBannerProps {
  locale: Locale;
}

export function StatsBanner({ locale }: StatsBannerProps) {
  return (
    <section className="w-full bg-primary-container text-on-primary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {SITE_COPY.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col gap-1.5">
              <span className="text-3xl sm:text-4xl font-semibold text-secondary-fixed-dim tabular-nums tracking-tight">
                {stat.value[locale]}
              </span>
              <span className="text-base sm:text-lg font-medium text-on-primary">
                {stat.title[locale]}
              </span>
              <span className="text-xs sm:text-sm text-on-primary-container">
                {stat.subtitle[locale]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
