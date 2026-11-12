'use client';

import React from 'react';
import { translations } from '@/lib/i18n';
import { Language } from '@/lib/types';
import { Edit3, Sliders, CheckCheck } from 'lucide-react';

interface HowItWorksProps {
  lang: Language;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ lang }) => {
  const t = translations[lang];

  const steps = [
    {
      num: '01',
      icon: Edit3,
      title: t.howStep1Title,
      description: t.howStep1Desc,
    },
    {
      num: '02',
      icon: Sliders,
      title: t.howStep2Title,
      description: t.howStep2Desc,
    },
    {
      num: '03',
      icon: CheckCheck,
      title: t.howStep3Title,
      description: t.howStep3Desc,
    },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-brand-ivory/60 dark:bg-brand-purple-night/30 border-t border-brand-lightGray dark:border-brand-purple-surface/50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark dark:text-brand-gold-soft block mb-2">
            {lang === 'ar' ? 'طريقة العمل' : 'Simple Workflow'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-purple-deep dark:text-brand-ivory font-arabic">
            {t.howItWorksTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative p-8 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-subtle flex flex-col items-center text-center group hover:border-brand-gold-elegant transition-all"
              >
                <div className="absolute -top-3.5 px-3 py-0.5 rounded-full bg-brand-gold-elegant text-brand-purple-dark text-xs font-black font-mono shadow-sm">
                  {step.num}
                </div>

                <div className="w-14 h-14 rounded-2xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft mb-6 group-hover:scale-105 transition-transform mt-2">
                  <Icon className="w-7 h-7 text-brand-gold-dark dark:text-brand-gold-soft" />
                </div>

                <h3 className="text-lg font-bold text-brand-purple-deep dark:text-brand-ivory mb-2 font-arabic">
                  {step.title}
                </h3>
                <p className="text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
