'use client';

import React from 'react';
import { translations } from '@/lib/i18n';
import { Language } from '@/lib/types';
import { BookOpen, UserCheck, ShieldCheck } from 'lucide-react';

interface EducationalSectionProps {
  lang: Language;
}

export const EducationalSection: React.FC<EducationalSectionProps> = ({ lang }) => {
  const t = translations[lang];

  const cards = [
    {
      icon: BookOpen,
      title: t.eduCard1Title,
      description: t.eduCard1Desc,
    },
    {
      icon: UserCheck,
      title: t.eduCard2Title,
      description: t.eduCard2Desc,
    },
    {
      icon: ShieldCheck,
      title: t.eduCard3Title,
      description: t.eduCard3Desc,
    },
  ];

  return (
    <section className="py-16 md:py-24 border-t border-brand-lightGray dark:border-brand-purple-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark dark:text-brand-gold-soft block mb-2">
            {lang === 'ar' ? 'فلسفة التطوير' : 'Pedagogical Philosophy'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-purple-deep dark:text-brand-ivory mb-4 font-arabic">
            {t.eduTitle}
          </h2>
          <p className="text-base text-brand-muted dark:text-brand-ivory/80 leading-relaxed">
            {t.eduSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft mb-5">
                    <Icon className="w-6 h-6 text-brand-gold-dark dark:text-brand-gold-soft" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-purple-deep dark:text-brand-ivory mb-2 font-arabic">
                    {card.title}
                  </h3>
                  <p className="text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
