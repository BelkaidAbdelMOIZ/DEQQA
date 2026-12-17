'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SettingsModal } from '@/components/SettingsModal';
import { Language, EnglishVariant } from '@/lib/types';
import { CheckCircle2, Target, HeartHandshake, BookOpen, ArrowLeft, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const [lang, setLang] = useState<Language>('ar');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="flex flex-col min-h-screen bg-brand-ivory dark:bg-brand-purple-night text-brand-charcoal dark:text-brand-ivory transition-colors"
    >
      <Header
        lang={lang}
        onToggleLang={() => setLang((p) => (p === 'ar' ? 'en' : 'ar'))}
        theme={theme}
        onToggleTheme={() => setTheme((p) => (p === 'light' ? 'dark' : 'light'))}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="flex-1 py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark dark:text-brand-gold-soft">
              {isAr ? 'رسالة المنظومة' : 'Our Mission'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-brand-purple-deep dark:text-brand-ivory font-arabic">
              {isAr ? 'عن مشروع دقّة (DEQQA)' : 'About DEQQA'}
            </h1>
            <p className="text-base sm:text-lg text-brand-muted dark:text-brand-ivory/80 max-w-2xl mx-auto leading-relaxed">
              {isAr
                ? 'منظومة لغوية ذكية متخصصة في الارتقاء بجودة الكتابة العربية والإنجليزية عبر الدقة الصارمة والتعلم المستمر.'
                : 'An intelligent language platform dedicated to elevating Arabic and English writing precision through rigorous standards and lasting educational value.'}
            </p>
          </div>

          {/* Core Philosophy Section */}
          <div className="p-8 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-card space-y-6">
            <h2 className="text-xl font-bold text-brand-purple-deep dark:text-brand-gold-soft font-arabic flex items-center gap-2">
              <Target className="w-5 h-5 text-brand-gold-elegant" />
              <span>{isAr ? 'لماذا وُجدت دقّة؟' : 'Why DEQQA Exists'}</span>
            </h2>
            <p className="text-sm sm:text-base text-brand-charcoal/90 dark:text-brand-ivory/90 leading-relaxed">
              {isAr
                ? 'تعاني أدوات التدقيق الآلي التقليدية من مشكلتين رئيسيتين: إما السطحية في التعامل مع خصوصية اللغة العربية وقواعدها الصرفية الدقيقة، أو فرض تعديلات آلية مبهمة دون توضيح سبب الخطأ. تأسست "دقّة" لتقدم بديلاً رصيناً يجمع بين الدقة اللغوية، واحترام أسلوب الكاتب الأصيل، وتقديم شروحات تعليمية تشرح الخطأ وكيفية تجنبه مستقبلاً.'
                : 'Conventional automated writing tools often suffer from two major shortcomings: superficial handling of Arabic morphological complexity, and opaque automated replacements without grammatical explanation. DEQQA was engineered to provide a principled alternative combining linguistic precision, genuine respect for the writer\'s voice, and pedagogical insights that explain why a change was suggested.'}
            </p>
          </div>

          {/* Core Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white dark:bg-brand-purple-surface/40 border border-brand-lightGray dark:border-brand-purple-surface shadow-subtle">
              <CheckCircle2 className="w-6 h-6 text-brand-gold-elegant mb-3" />
              <h3 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory mb-2 font-arabic">
                {isAr ? 'الدقة والمصداقية' : 'Precision & Truthfulness'}
              </h3>
              <p className="text-xs text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'لا نبتكر استجابات وهمية. نعتمد على محركات نحوية موثوقة وقواعد معيارية واضحة.'
                  : 'We do not generate hallucinated output. We rely on verified NLP engines and deterministic linguistic rules.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white dark:bg-brand-purple-surface/40 border border-brand-lightGray dark:border-brand-purple-surface shadow-subtle">
              <BookOpen className="w-6 h-6 text-brand-gold-elegant mb-3" />
              <h3 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory mb-2 font-arabic">
                {isAr ? 'التعليم قبل الاستبدال' : 'Education Before Replacement'}
              </h3>
              <p className="text-xs text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'الهدف ليس مجرد تصحيح النص، بل تمكين الكاتب من فهم عثراته وتطوير ملكته اللغوية.'
                  : 'The goal is not simply replacing words, but empowering authors to master grammar and typography.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white dark:bg-brand-purple-surface/40 border border-brand-lightGray dark:border-brand-purple-surface shadow-subtle">
              <HeartHandshake className="w-6 h-6 text-brand-gold-elegant mb-3" />
              <h3 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory mb-2 font-arabic">
                {isAr ? 'احترام الخصوصية' : 'Privacy'}
              </h3>
              <p className="text-xs text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'لا نحفظ نصوصك ولا ندرّب عليها نماذج. بعض الميزات تستعين بخدمات خارجية مذكورة في سياسة الخصوصية.'
                  : 'We do not save your text or train models on it. Some features use external services listed in the privacy policy.'}
              </p>
            </div>
          </div>

          {/* Back CTA */}
          <div className="text-center pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-purple-deep hover:bg-brand-purple-dark text-white font-bold text-sm shadow-card transition-all"
            >
              <span>{isAr ? 'العودة إلى محرر الكتابة' : 'Return to Writing Workspace'}</span>
              <ArrowIcon className="w-4 h-4 text-brand-gold-soft" />
            </Link>
          </div>
        </div>
      </main>

      <Footer lang={lang} />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        lang={lang}
        englishVariant="en-US"
        onSaveVariant={() => {}}
        userApiKey=""
        onSaveApiKey={() => {}}
      />
    </div>
  );
}
