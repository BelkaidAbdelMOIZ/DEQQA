'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SettingsModal } from '@/components/SettingsModal';
import { Language } from '@/lib/types';
import { ShieldCheck, Lock, EyeOff, Server, ArrowLeft, ArrowRight } from 'lucide-react';

export default function PrivacyPage() {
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
        <div className="space-y-10">
          {/* Header */}
          <div className="text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark dark:text-brand-gold-soft">
              {isAr ? 'حماية البيانات' : 'Data Protection'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-brand-purple-deep dark:text-brand-ivory font-arabic">
              {isAr ? 'الخصوصية والأمان في دقّة' : 'Privacy & Security Policy'}
            </h1>
            <p className="text-base text-brand-muted dark:text-brand-ivory/80 max-w-2xl mx-auto leading-relaxed">
              {isAr
                ? 'تُعالَج نصوصك على خادم دقّة، وتُرسَل بعض الميزات نصَّك إلى خدمات خارجية. هذا بيان ما يحدث فعلاً.'
                : 'Your text is processed on the DEQQA server, and some features send it to external services. This is what actually happens.'}
            </p>
          </div>

          {/* Privacy Commitments */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft">
                <Server className="w-5 h-5 text-brand-gold-elegant" />
              </div>
              <h2 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory font-arabic">
                {isAr ? '1. التخزين والاستضافة' : '1. Storage & Hosting'}
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'لا تحفظ شيفرة دقّة نصوصك في قاعدة بيانات ولا تكتبها في سجلاتها. التطبيق مستضاف على Vercel التي تعالج الطلبات وفق سياستها.'
                  : 'DEQQA code does not save your text to a database or write it to its logs. The app is hosted on Vercel, which processes requests under its own policy.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft">
                <EyeOff className="w-5 h-5 text-brand-gold-elegant" />
              </div>
              <h2 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory font-arabic">
                {isAr ? '2. الخدمات الخارجية' : '2. External Services'}
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'التدقيق العربي يجري على خادم دقّة. التشكيل يرسل نصك إلى tahadz.com (مشكال)، وتدقيق الإنجليزية وتحليلها إلى LanguageTool. ولكل خدمة سياستها في التعامل مع النص. دقّة لا تستخدم نصوصك لتدريب النماذج.'
                  : 'Arabic proofreading runs on the DEQQA server. Diacritization sends your text to tahadz.com (Mishkal); English checking and analysis send it to LanguageTool. Each service applies its own data policy. DEQQA does not train models on your text.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft">
                <Lock className="w-5 h-5 text-brand-gold-elegant" />
              </div>
              <h2 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory font-arabic">
                {isAr ? '3. مفتاح API الاختياري' : '3. Optional API Key'}
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'مفتاح Gemini الاختياري يُحفظ في متصفحك، ويُرسَل مع طلب «تحسين الأسلوب» عبر خادم دقّة إلى Google مع نصك. لا تحفظه شيفرة دقّة.'
                  : 'An optional Gemini key is stored in your browser. With each “Improve” request it passes through the DEQQA server to Google, along with your text. DEQQA code does not store it.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft">
                <ShieldCheck className="w-5 h-5 text-brand-gold-elegant" />
              </div>
              <h2 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory font-arabic">
                {isAr ? '4. تشفير الاتصال' : '4. Encryption in Transit'}
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'الاتصال بين متصفحك ودقّة، وبين دقّة والخدمات الخارجية، يجري عبر HTTPS. وهو ليس تشفيراً تاماً بين الطرفين: يقرأ الخادم النص ليعالجه.'
                  : 'Connections between your browser and DEQQA, and from DEQQA to external services, use HTTPS. This is not end-to-end encryption: the server reads the text to process it.'}
              </p>
            </div>
          </div>

          {/* Return CTA */}
          <div className="text-center pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-purple-deep hover:bg-brand-purple-dark text-white font-bold text-sm shadow-card transition-all"
            >
              <span>{isAr ? 'العودة إلى المحرر' : 'Return to Workspace'}</span>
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
