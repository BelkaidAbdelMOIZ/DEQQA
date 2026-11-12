'use client';

import React from 'react';
import { Language } from '@/lib/types';
import { Globe2, ArrowRightLeft } from 'lucide-react';

interface LanguageSupportProps {
  lang: Language;
}

export const LanguageSupport: React.FC<LanguageSupportProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  return (
    <section className="py-16 md:py-24 bg-brand-ivory/50 dark:bg-brand-purple-night/40 border-t border-brand-lightGray dark:border-brand-purple-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-purple-soft text-brand-purple-deep dark:bg-brand-purple-surface dark:text-brand-gold-soft mb-3 border border-brand-purple-deep/10">
            <Globe2 className="w-3.5 h-3.5 text-brand-gold-elegant" />
            <span>{isAr ? 'ازدواجية لغوية أصيلة' : 'Native Bilingual Dual-Engine'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-purple-deep dark:text-brand-ivory mb-4 font-arabic">
            {isAr
              ? 'مصمم بعناية للعربية والإنجليزية'
              : 'Engineered for Arabic and English Precision'}
          </h2>
          <p className="text-base text-brand-muted dark:text-brand-ivory/80 leading-relaxed">
            {isAr
              ? 'توجيه كامل من اليمين إلى اليسار (RTL) للنصوص العربية مع ضبط الخطوط والقواعد الصرفية، وتوجيه من اليسار إلى اليمين (LTR) للنصوص الإنجليزية مع دعم اللكنتين الأمريكية والبريطانية.'
              : 'Full Right-to-Left (RTL) orientation for Arabic alongside Left-to-Right (LTR) for English, respecting the unique typographic and grammatical standards of both languages.'}
          </p>
        </div>

        {/* Dual Card Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Arabic Card */}
          <div
            className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/60 border border-brand-lightGray dark:border-brand-purple-surface shadow-card text-right"
            dir="rtl"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-purple-deep text-white">
                العربية (RTL)
              </span>
              <span className="text-xs text-brand-gold-dark dark:text-brand-gold-soft font-bold">
                همزات • تنوين • تشكيل • نحو
              </span>
            </div>
            <p className="text-lg font-bold text-brand-charcoal dark:text-brand-ivory font-arabic mb-3">
              «الكتابة بدقّة ليست ترفاً، بل وعاء الفكر وسرّ التأثير.»
            </p>
            <p className="text-xs text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
              يدعم قواعد رسم الهمزة المتقاطعة، والتاء المربوطة، وتصويب الأخطاء الصرفية مع التشكيل الآلي بالحركات عبر محرك مشكال المفتوح.
            </p>
          </div>

          {/* English Card */}
          <div
            className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/60 border border-brand-lightGray dark:border-brand-purple-surface shadow-card text-left"
            dir="ltr"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-purple-deep text-white">
                English (LTR)
              </span>
              <span className="text-xs text-brand-gold-dark dark:text-brand-gold-soft font-bold">
                Grammar • Spelling • Variants
              </span>
            </div>
            <p className="text-lg font-bold text-brand-charcoal dark:text-brand-ivory font-latin mb-3">
              "Precision in writing reflects clarity of thought and depth of purpose."
            </p>
            <p className="text-xs text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
              Real grammar, typography, and punctuation checking powered by LanguageTool, supporting American and British conventions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
