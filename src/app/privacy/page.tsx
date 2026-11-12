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
                ? 'نحن ندرك أن نصوصك ومراسلاتك قد تتضمن معلومات شخصية أو مهنية حساسة. فيما يلي التزامنا الصارم بحماية خصوصيتك.'
                : 'We recognize that your drafts may contain sensitive personal or professional information. Here is our unequivocal commitment to protecting your text.'}
            </p>
          </div>

          {/* Privacy Commitments */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft">
                <Server className="w-5 h-5 text-brand-gold-elegant" />
              </div>
              <h2 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory font-arabic">
                {isAr ? '1. انعدام التخزين الدائم للنصوص' : '1. Zero Permanent Text Storage'}
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'تتم معالجة نصوصك لحظياً في الذاكرة المؤقتة أثناء طلب التدقيق فقط، ولا يتم حفظ أي جزء من نصوصك في قواعد بيانات أو ملفات سجل خادم دائمة.'
                  : 'Your text is processed strictly in-memory during execution. No user drafts or sentences are ever saved to persistent databases or server log files.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft">
                <EyeOff className="w-5 h-5 text-brand-gold-elegant" />
              </div>
              <h2 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory font-arabic">
                {isAr ? '2. لا تدريب على بيانات المستخدمين' : '2. No Model Training on User Data'}
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'لا نستخدم نصوص المستخدمين مطلقاً لتدريب أو صقل أي نماذج ذكاء اصطناعي، ولا نشارك البيانات مع أي طرف ثالث لأغراض إعلانية أو استخبارية.'
                  : 'We never harvest user drafts for machine learning training datasets. Your words remain strictly your intellectual property.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft">
                <Lock className="w-5 h-5 text-brand-gold-elegant" />
              </div>
              <h2 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory font-arabic">
                {isAr ? '3. حفظ المفاتيح محلياً فقط (BYOK)' : '3. Local Key Storage Only'}
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'إذا قمت بإدخال مفتاح API اختياري، فإنه يُحفظ حصراً داخل متصفحك (LocalStorage) ولا يُرسل أو يُخزن في أي خادم تابع لنا.'
                  : 'If you choose to input a personal API key, it is saved exclusively in your browser\'s local storage and is never persisted on our servers.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-purple-soft dark:bg-brand-purple-surface flex items-center justify-center text-brand-purple-deep dark:text-brand-gold-soft">
                <ShieldCheck className="w-5 h-5 text-brand-gold-elegant" />
              </div>
              <h2 className="text-base font-bold text-brand-purple-deep dark:text-brand-ivory font-arabic">
                {isAr ? '4. تشفير الاتصال وحماية البيانات' : '4. End-to-End Encryption in Transit'}
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
                {isAr
                  ? 'تنتقل جميع البيانات عبر بروتوكولات HTTPS المشفرة وفق أحدث معايير الأمان لمنع أي اعتراض أو استراق.'
                  : 'All communications between client and server are strictly encrypted using TLS/HTTPS to prevent interception.'}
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
