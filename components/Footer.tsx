'use client';

import { Scale } from 'lucide-react';
import { SITE_COPY, type Locale, type PracticeAreaId } from '@/lib/content';

interface FooterProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  onNavigate: (sectionId: string) => void;
  onSelectPracticeArea: (areaId: PracticeAreaId) => void;
}

export function Footer({
  locale,
  onToggleLocale,
  onNavigate,
  onSelectPracticeArea,
}: FooterProps) {
  return (
    <footer className="w-full bg-primary-container text-on-primary py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded bg-white/10 text-secondary-fixed-dim flex items-center justify-center shrink-0">
                <Scale className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold text-on-primary">
                {SITE_COPY.brand.short[locale]}
              </span>
            </div>
            <p className="text-sm text-on-primary-container leading-relaxed">
              {SITE_COPY.brand.footerTagline[locale]}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-on-primary mb-4">
              {SITE_COPY.footer.quickLinksTitle[locale]}
            </h3>
            <ul className="space-y-2.5 text-sm text-on-primary-container">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('hero');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {SITE_COPY.nav.home[locale]}
                </a>
              </li>
              <li>
                <a
                  href="#about-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about-us');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {SITE_COPY.nav.about[locale]}
                </a>
              </li>
              <li>
                <a
                  href="#legal-insights"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('legal-insights');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {SITE_COPY.nav.insights[locale]}
                </a>
              </li>
              <li>
                <a
                  href="#consultation-form"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('consultation-form');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {SITE_COPY.nav.contact[locale]}
                </a>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="text-sm font-semibold text-on-primary mb-4">
              {SITE_COPY.footer.practiceTitle[locale]}
            </h3>
            <ul className="space-y-2.5 text-sm text-on-primary-container">
              {SITE_COPY.footer.practiceLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href="#consultation-form"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPracticeArea(link.id);
                    }}
                    className="hover:text-on-primary transition-colors"
                  >
                    {link[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Language & Connect */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-on-primary">
              {SITE_COPY.footer.languageTitle[locale]}
            </h3>
            <div className="flex items-center gap-2 text-xs font-medium text-on-primary-container">
              <button
                type="button"
                onClick={() => onToggleLocale('ar')}
                className={`cursor-pointer transition-colors ${
                  locale === 'ar' ? 'text-on-primary font-semibold' : 'hover:text-on-primary'
                }`}
              >
                العربية
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onToggleLocale('en')}
                className={`cursor-pointer transition-colors ${
                  locale === 'en' ? 'text-on-primary font-semibold' : 'hover:text-on-primary'
                }`}
              >
                English
              </button>
            </div>
            <a
              href="#consultation-form"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('consultation-form');
              }}
              className="inline-block bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container px-5 py-2.5 rounded text-sm font-medium transition-colors"
            >
              {SITE_COPY.nav.bookCta[locale]}
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-primary-container">
          <span>{SITE_COPY.footer.copyright[locale]}</span>
          <span>{SITE_COPY.footer.locations[locale]}</span>
        </div>
      </div>
    </footer>
  );
}
