'use client';

import React from 'react';
import { translations } from '@/lib/i18n';
import { Language } from '@/lib/types';
import {
  SpellCheck,
  CheckCircle,
  Quote,
  Wand2,
  Sparkles,
  GraduationCap,
} from 'lucide-react';

interface FeaturesProps {
  lang: Language;
}

export const Features: React.FC<FeaturesProps> = ({ lang }) => {
  const t = translations[lang];

  const features = [
    {
      icon: SpellCheck,
      title: t.feat1Title,
      description: t.feat1Desc,
    },
    {
      icon: CheckCircle,
      title: t.feat2Title,
      description: t.feat2Desc,
    },
    {
      icon: Quote,
      title: t.feat3Title,
      description: t.feat3Desc,
    },
    {
      icon: Wand2,
      title: t.feat4Title,
      description: t.feat4Desc,
    },
    {
      icon: Sparkles,
      title: t.feat5Title,
      description: t.feat5Desc,
    },
    {
      icon: GraduationCap,
      title: t.feat6Title,
      description: t.feat6Desc,
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 border-t border-brand-lightGray dark:border-brand-purple-surface/50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark dark:text-brand-gold-soft block mb-2">
            {lang === 'ar' ? 'القدرات الجوهرية' : 'Core Capabilities'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-purple-deep dark:text-brand-ivory mb-4 font-arabic">
            {t.featuresTitle}
          </h2>
          <p className="text-base text-brand-muted dark:text-brand-ivory/80 leading-relaxed">
            {t.featuresSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-subtle hover:shadow-card hover:border-brand-gold-elegant/50 transition-all duration-200 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft mb-5 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6 text-brand-gold-dark dark:text-brand-gold-soft" />
                </div>
                <h3 className="text-lg font-bold text-brand-purple-deep dark:text-brand-ivory mb-2 font-arabic">
                  {feature.title}
                </h3>
                <p className="text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
