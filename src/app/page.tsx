'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Workspace } from '@/components/Workspace';
import { Features } from '@/components/Features';
import { HowItWorks } from '@/components/HowItWorks';
import { EducationalSection } from '@/components/EducationalSection';
import { LanguageSupport } from '@/components/LanguageSupport';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';
import { SettingsModal } from '@/components/SettingsModal';
import { Language, EnglishVariant } from '@/lib/types';

export default function Home() {
  const [lang, setLang] = useState<Language>('ar');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [englishVariant, setEnglishVariant] = useState<EnglishVariant>('en-US');
  const [userApiKey, setUserApiKey] = useState<string>('');
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  // Load preferences from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const savedLang = localStorage.getItem('deqqa_lang') as Language;
    if (savedLang === 'ar' || savedLang === 'en') {
      setLang(savedLang);
    }

    const savedTheme = localStorage.getItem('deqqa_theme') as 'light' | 'dark';
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }

    const savedVariant = localStorage.getItem('deqqa_variant') as EnglishVariant;
    if (savedVariant === 'en-US' || savedVariant === 'en-GB') {
      setEnglishVariant(savedVariant);
    }

    const savedKey = localStorage.getItem('deqqa_user_api_key') || '';
    setUserApiKey(savedKey);
  }, []);

  // Sync HTML attributes when lang or theme changes
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    localStorage.setItem('deqqa_lang', lang);
    localStorage.setItem('deqqa_theme', theme);
    localStorage.setItem('deqqa_variant', englishVariant);
    if (userApiKey) {
      localStorage.setItem('deqqa_user_api_key', userApiKey);
    } else {
      localStorage.removeItem('deqqa_user_api_key');
    }
  }, [lang, theme, englishVariant, userApiKey, mounted]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleScrollToWorkspace = () => {
    const el = document.getElementById('workspace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-ivory dark:bg-brand-purple-night text-brand-charcoal dark:text-brand-ivory transition-colors duration-300">
      {/* Header */}
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onStartWriting={handleScrollToWorkspace}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero lang={lang} onStartWriting={handleScrollToWorkspace} />

        {/* Writing Workspace */}
        <Workspace
          lang={lang}
          englishVariant={englishVariant}
          userApiKey={userApiKey}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        {/* Features Section */}
        <Features lang={lang} />

        {/* How It Works Section */}
        <HowItWorks lang={lang} />

        {/* Educational Section */}
        <EducationalSection lang={lang} />

        {/* Bilingual Support Section */}
        <LanguageSupport lang={lang} />

        {/* Bottom CTA */}
        <CTASection lang={lang} onStartWriting={handleScrollToWorkspace} />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        lang={lang}
        englishVariant={englishVariant}
        onSaveVariant={setEnglishVariant}
        userApiKey={userApiKey}
        onSaveApiKey={setUserApiKey}
      />
    </div>
  );
}
