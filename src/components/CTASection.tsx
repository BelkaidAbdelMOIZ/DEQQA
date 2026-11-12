'use client';

import React from 'react';
import { translations } from '@/lib/i18n';
import { Language } from '@/lib/types';
import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

interface CTASectionProps {
  lang: Language;
  onStartWriting?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ lang, onStartWriting }) => {
  const t = translations[lang];
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16 md:py-24 bg-brand-purple-deep dark:bg-brand-purple-dark text-white relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-gold-elegant/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-purple-soft/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="w-12 h-12 mx-auto rounded-full bg-brand-gold-elegant/20 flex items-center justify-center text-brand-gold-soft mb-6">
          <Sparkles className="w-6 h-6 text-brand-gold-soft" />
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 font-arabic tracking-tight text-white">
          {t.ctaTitle}
        </h2>

        <p className="max-w-xl mx-auto text-base sm:text-lg text-brand-ivory/80 mb-8 leading-relaxed">
          {t.ctaSubtitle}
        </p>

        <a
          href="#workspace"
          onClick={onStartWriting}
          className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-base font-bold bg-brand-gold-elegant hover:bg-brand-gold-soft text-brand-purple-dark shadow-elevated transition-all duration-200 hover:scale-105 active:scale-95"
        >
          <span>{t.ctaButton}</span>
          <ArrowIcon className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
