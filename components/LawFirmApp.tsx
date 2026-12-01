'use client';

import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import type { Locale, PracticeAreaId } from '@/lib/content';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { StatsBanner } from './StatsBanner';
import { PracticeAreasSection } from './PracticeAreasSection';
import { MethodologySection } from './MethodologySection';
import { InsightsSection } from './InsightsSection';
import { ConsultationSection } from './ConsultationSection';
import { Footer } from './Footer';

export function LawFirmApp() {
  const [locale, setLocale] = useState<Locale>('ar');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedPracticeArea, setSelectedPracticeArea] =
    useState<PracticeAreaId>('corporate');

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    const sectionIds = [
      'hero',
      'practice-areas',
      'about-us',
      'legal-insights',
      'consultation-form',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      const headerOffset = 84;
      const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  }, []);

  const handleSelectForConsultation = useCallback(
    (areaId: PracticeAreaId) => {
      setSelectedPracticeArea(areaId);
      handleNavigate('consultation-form');
      setTimeout(() => {
        const input = document.getElementById('full-name');
        input?.focus({ preventScroll: true });
      }, 400);
    },
    [handleNavigate]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        className="min-h-screen flex flex-col bg-surface text-on-surface"
      >
        <Navbar
          locale={locale}
          activeSection={activeSection}
          onToggleLocale={setLocale}
          onNavigate={handleNavigate}
        />

        <main className="flex-1 w-full pt-20">
          <HeroSection locale={locale} onNavigate={handleNavigate} />
          <StatsBanner locale={locale} />
          <PracticeAreasSection
            locale={locale}
            onSelectForConsultation={handleSelectForConsultation}
          />
          <MethodologySection locale={locale} />
          <InsightsSection
            locale={locale}
            onDiscussTopic={() => handleNavigate('consultation-form')}
          />
          <ConsultationSection
            locale={locale}
            selectedPracticeArea={selectedPracticeArea}
            onPracticeAreaChange={setSelectedPracticeArea}
          />
        </main>

        <Footer
          locale={locale}
          onToggleLocale={setLocale}
          onNavigate={handleNavigate}
          onSelectPracticeArea={handleSelectForConsultation}
        />
      </div>
    </MotionConfig>
  );
}
