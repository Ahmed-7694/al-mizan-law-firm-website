'use client';

import { useState } from 'react';
import { Scale, Menu, X } from 'lucide-react';
import { SITE_COPY, type Locale } from '@/lib/content';

interface NavbarProps {
  locale: Locale;
  activeSection: string;
  onToggleLocale: (next: Locale) => void;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({
  locale,
  activeSection,
  onToggleLocale,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: SITE_COPY.nav.home[locale] },
    { id: 'about-us', label: SITE_COPY.nav.about[locale] },
    { id: 'practice-areas', label: SITE_COPY.nav.practice[locale] },
    { id: 'legal-insights', label: SITE_COPY.nav.insights[locale] },
    { id: 'consultation-form', label: SITE_COPY.nav.contact[locale] },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant/60">
      <div className="h-20 max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary rounded"
        >
          <span className="w-9 h-9 rounded bg-primary-container text-secondary-fixed-dim flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
            <Scale className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="text-base sm:text-lg font-semibold text-primary tracking-tight whitespace-nowrap hidden xl:inline">
            {SITE_COPY.brand.full[locale]}
          </span>
          <span className="text-base sm:text-lg font-semibold text-primary tracking-tight whitespace-nowrap xl:hidden">
            {SITE_COPY.brand.short[locale]}
          </span>
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${
                  isActive
                    ? 'text-primary font-semibold border-secondary'
                    : 'text-on-surface-variant font-medium border-transparent hover:text-primary hover:border-outline-variant'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={locale === 'ar' ? 'تغيير اللغة' : 'Language Switcher'}
            className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant bg-surface-container-low px-2.5 py-1.5 rounded border border-outline-variant/60 shrink-0"
          >
            <button
              type="button"
              onClick={() => onToggleLocale('ar')}
              aria-pressed={locale === 'ar'}
              className={`px-1.5 py-0.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
                locale === 'ar'
                  ? 'text-primary font-semibold bg-surface-container-lowest shadow-xs'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              AR
            </button>
            <span aria-hidden="true" className="text-outline-variant">
              |
            </span>
            <button
              type="button"
              onClick={() => onToggleLocale('en')}
              aria-pressed={locale === 'en'}
              className={`px-1.5 py-0.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
                locale === 'en'
                  ? 'text-primary font-semibold bg-surface-container-lowest shadow-xs'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#consultation-form"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('consultation-form');
            }}
            className="hidden sm:inline-flex items-center justify-center bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container px-4 py-2.5 rounded text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            {SITE_COPY.nav.bookCta[locale]}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? SITE_COPY.nav.closeMenu[locale] : SITE_COPY.nav.openMenu[locale]
            }
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded text-primary hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/60 px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`px-3 py-3 rounded text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-surface-container-low text-primary font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#consultation-form"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('consultation-form');
              }}
              className="mt-2 bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container px-4 py-3 rounded text-sm font-medium text-center transition-colors"
            >
              {SITE_COPY.nav.bookCta[locale]}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
