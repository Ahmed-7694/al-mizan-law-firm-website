'use client';

import Image from 'next/image';
import { CheckSquare, FilePenLine, Radar, Lock } from 'lucide-react';
import { IMAGES, SITE_COPY, type Locale } from '@/lib/content';

interface MethodologySectionProps {
  locale: Locale;
}

export function MethodologySection({ locale }: MethodologySectionProps) {
  const getPillarIcon = (icon: 'fact_check' | 'edit_document' | 'radar' | 'lock') => {
    const cls = 'w-7 h-7 text-secondary shrink-0';
    switch (icon) {
      case 'fact_check':
        return <CheckSquare className={cls} aria-hidden="true" />;
      case 'edit_document':
        return <FilePenLine className={cls} aria-hidden="true" />;
      case 'radar':
        return <Radar className={cls} aria-hidden="true" />;
      case 'lock':
        return <Lock className={cls} aria-hidden="true" />;
    }
  };

  return (
    <section id="about-us" className="w-full bg-surface-container-low py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Narrative + Desk Image */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="block text-xs font-medium text-secondary tracking-wide">
                {SITE_COPY.methodologySection.kicker[locale]}
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight text-balance">
                {SITE_COPY.methodologySection.title[locale]}
              </h2>
            </div>

            <p className="text-base text-on-surface-variant leading-relaxed">
              {SITE_COPY.methodologySection.description[locale]}
            </p>

            <div className="rounded-xl overflow-hidden shadow-md aspect-[16/10] relative bg-primary-container">
              <Image
                src={IMAGES.methodologyDesk}
                alt={SITE_COPY.methodologySection.imageAlt[locale]}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>

          {/* 2x2 Pillar Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SITE_COPY.methodologySection.pillars.map((pillar) => (
              <div
                key={pillar.icon}
                className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/40 shadow-xs space-y-3"
              >
                {getPillarIcon(pillar.icon)}
                <h3 className="text-xl font-semibold text-primary">
                  {pillar.title[locale]}
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  {pillar.description[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
