import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DEQQA (دقّة) — Write with Precision | مساعد الكتابة الذكي',
  description:
    'DEQQA is an intelligent bilingual Arabic and English writing assistant. Detect errors, refine style, add diacritics, and learn from detailed linguistic feedback.',
  keywords: [
    'DEQQA',
    'دقّة',
    'Arabic grammar checker',
    'تدقيق لغوي عربي',
    'English writing assistant',
    'تصحيح إملائي',
    'تشكيل النصوص العربية',
    'مساعد الكتابة الذكي',
    'LanguageTool Arabic',
  ],
  authors: [{ name: 'DEQQA Project' }],
  metadataBase: new URL('https://deqqa.com'),
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'DEQQA (دقّة) — Write with Precision',
    description:
      'Intelligent bilingual writing assistant for Arabic and English with authentic grammatical explanations.',
    url: 'https://deqqa.com',
    siteName: 'DEQQA',
    locale: 'ar_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DEQQA (دقّة) — Write with Precision',
    description: 'Bilingual Arabic-English precision writing assistant.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col selection:bg-brand-gold-soft selection:text-brand-purple-dark">
        {children}
      </body>
    </html>
  );
}
