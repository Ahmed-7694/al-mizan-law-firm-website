import type { Metadata } from 'next';
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-latin',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'مكتب الميزان للمحاماة والاستشارات القانونية | Al-Mizan Law Firm',
  description:
    'تمثيل قانوني رفيع المستوى واستشارات استراتيجية للشركات والأفراد في الرياض ودبي ولندن. Bilingual corporate law firm specializing in commercial contracts, arbitration, labor law, and intellectual property.',
  keywords: [
    'مكتب محاماة',
    'استشارات قانونية',
    'الرياض',
    'التحكيم التجاري',
    'حوكمة الشركات',
    'Al-Mizan Law Firm',
    'Corporate Law Riyadh',
    'Commercial Arbitration Saudi Arabia',
  ],
  openGraph: {
    title: 'مكتب الميزان للمحاماة والاستشارات القانونية | Al-Mizan Law Firm',
    description:
      'تمثيل قانوني رفيع المستوى واستشارات استراتيجية للشركات والأفراد وفق أعلى المعايير المهنية.',
    type: 'website',
    locale: 'ar_SA',
    alternateLocale: ['en_US'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مكتب الميزان للمحاماة والاستشارات القانونية | Al-Mizan Law Firm',
    description:
      'Strategic corporate legal representation, commercial arbitration, and institutional advisory.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'مكتب الميزان للمحاماة والاستشارات القانونية | Al-Mizan Law Firm',
    description:
      'Corporate law firm and strategic legal consultancy serving enterprises and private clients in Riyadh, Dubai, and London.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'King Abdullah Financial District (KAFD)',
      addressLocality: 'Riyadh',
      addressCountry: 'SA',
    },
    telephone: '+966 11 000 0000',
    email: 'advisory@almizan-law.com',
    areaServed: ['Riyadh', 'Dubai', 'London'],
    availableLanguage: ['Arabic', 'English'],
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${ibmPlexArabic.variable} ${plusJakarta.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-surface text-on-surface antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
