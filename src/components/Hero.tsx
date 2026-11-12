'use client';

import React from 'react';
import { translations } from '@/lib/i18n';
import { Language } from '@/lib/types';
import { Sparkles, Shield, Cpu, BookOpen, ArrowRight, ArrowLeft } from 'lucide-react';

interface HeroProps {
  lang: Language;
  onStartWriting: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onStartWriting }) => {
  const t = translations[lang];
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brand-purple-soft dark:bg-brand-purple-surface/40 rounded-full blur-3xl -z-10 pointer-events-none opacity-60" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Quality Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-purple-soft text-brand-purple-deep dark:bg-brand-purple-surface dark:text-brand-gold-soft border border-brand-purple-deep/10 dark:border-brand-gold-elegant/20 mb-6 shadow-subtle animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-brand-gold-elegant" />
          <span>
            {isAr
              ? 'المنظومة اللغوية الذكية للتدقيق العربي والإنجليزي'
              : 'Precision Arabic & English Linguistic Intelligence'}
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-brand-purple-deep dark:text-brand-ivory tracking-tight leading-tight md:leading-[1.15] mb-6 font-arabic">
          {t.tagline}
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-brand-muted dark:text-brand-ivory/80 leading-relaxed mb-8">
          {t.heroSubtitle}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#workspace"
            onClick={onStartWriting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-base font-bold bg-brand-purple-deep hover:bg-brand-purple-dark text-white shadow-elevated transition-all duration-200 hover:scale-[1.02] active:scale-95 group"
          >
            <span>{t.startWriting}</span>
            <ArrowIcon className="w-4 h-4 text-brand-gold-soft group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#features"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface text-brand-charcoal dark:text-brand-ivory hover:border-brand-gold-elegant transition-colors shadow-subtle"
          >
            <span>{t.navFeatures}</span>
          </a>
        </div>

        {/* Value Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-6 border-t border-brand-lightGray dark:border-brand-purple-surface/60 text-left">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-white/70 dark:bg-brand-purple-surface/40 border border-brand-lightGray/80 dark:border-brand-purple-surface">
            <Cpu className="w-5 h-5 text-brand-gold-elegant flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-brand-charcoal dark:text-brand-ivory">
                {isAr ? 'محركات حقيقية 100%' : 'Authentic NLP Engines'}
              </p>
              <p className="text-[11px] text-brand-muted dark:text-brand-ivory/60">
                {isAr ? 'بدون استجابات زائفة' : 'Zero hallucinated output'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-white/70 dark:bg-brand-purple-surface/40 border border-brand-lightGray/80 dark:border-brand-purple-surface">
            <BookOpen className="w-5 h-5 text-brand-gold-elegant flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-brand-charcoal dark:text-brand-ivory">
                {isAr ? 'قيمة تعليمية رصينة' : 'Educational Explanations'}
              </p>
              <p className="text-[11px] text-brand-muted dark:text-brand-ivory/60">
                {isAr ? 'شرح سبب كل تصحيح' : 'Understand why & how'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-white/70 dark:bg-brand-purple-surface/40 border border-brand-lightGray/80 dark:border-brand-purple-surface">
            <Shield className="w-5 h-5 text-brand-gold-elegant flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-brand-charcoal dark:text-brand-ivory">
                {isAr ? 'خصوصية تامة' : 'Zero Text Persistence'}
              </p>
              <p className="text-[11px] text-brand-muted dark:text-brand-ivory/60">
                {isAr ? 'معالجة آنية لا تُخزَّن' : 'In-memory processing only'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
