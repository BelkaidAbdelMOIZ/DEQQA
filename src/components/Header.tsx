'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { translations } from '@/lib/i18n';
import { Language } from '@/lib/types';
import {
  Globe,
  Moon,
  Sun,
  Settings,
  Sparkles,
  Menu,
  X,
  FileText,
  ShieldCheck,
  Info,
  CheckCircle2,
} from 'lucide-react';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSettings: () => void;
  onStartWriting?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onOpenSettings,
  onStartWriting,
}) => {
  const t = translations[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-ivory/95 dark:bg-brand-purple-night/95 backdrop-blur-md shadow-sm border-b border-brand-lightGray dark:border-brand-purple-surface'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Official Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <BrandLogo size="md" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            <Link
              href="#workspace"
              className="text-brand-charcoal dark:text-brand-ivory/90 hover:text-brand-purple-deep dark:hover:text-brand-gold-soft transition-colors flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4 text-brand-gold-elegant" />
              <span>{t.navWorkspace}</span>
            </Link>
            <Link
              href="#features"
              className="text-brand-charcoal dark:text-brand-ivory/90 hover:text-brand-purple-deep dark:hover:text-brand-gold-soft transition-colors"
            >
              {t.navFeatures}
            </Link>
            <Link
              href="#how-it-works"
              className="text-brand-charcoal dark:text-brand-ivory/90 hover:text-brand-purple-deep dark:hover:text-brand-gold-soft transition-colors"
            >
              {t.navHowItWorks}
            </Link>
            <Link
              href="/about"
              className="text-brand-charcoal dark:text-brand-ivory/90 hover:text-brand-purple-deep dark:hover:text-brand-gold-soft transition-colors flex items-center gap-1"
            >
              <Info className="w-3.5 h-3.5 opacity-70" />
              <span>{t.navAbout}</span>
            </Link>
            <Link
              href="/privacy"
              className="text-brand-charcoal dark:text-brand-ivory/90 hover:text-brand-purple-deep dark:hover:text-brand-gold-soft transition-colors flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5 opacity-70" />
              <span>{t.navPrivacy}</span>
            </Link>
          </nav>

          {/* Controls: Language, Theme, Settings & CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={onToggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface text-xs font-semibold text-brand-charcoal dark:text-brand-ivory hover:border-brand-gold-elegant transition-all shadow-subtle"
              title="Switch language / تغيير اللغة"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 text-brand-gold-elegant" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Theme Switcher */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface text-brand-charcoal dark:text-brand-ivory hover:text-brand-gold-elegant transition-all shadow-subtle"
              title={theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-brand-purple-deep" />
              ) : (
                <Sun className="w-4 h-4 text-brand-gold-soft" />
              )}
            </button>

            {/* Settings Button */}
            <button
              onClick={onOpenSettings}
              className="p-2 rounded-lg border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface text-brand-charcoal dark:text-brand-ivory hover:text-brand-gold-elegant transition-all shadow-subtle"
              title={t.settingsTitle}
              aria-label="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Start Writing Primary CTA */}
            <a
              href="#workspace"
              onClick={onStartWriting}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-brand-purple-deep hover:bg-brand-purple-dark text-white shadow-card transition-all hover:shadow-goldGlow active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-brand-gold-soft" />
              <span>{t.startWriting}</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onToggleLang}
              className="px-2.5 py-1 rounded-md text-xs font-semibold border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface text-brand-charcoal dark:text-brand-ivory"
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
            <button
              onClick={onToggleTheme}
              className="p-1.5 rounded-md border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface text-brand-charcoal dark:text-brand-ivory"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-brand-charcoal dark:text-brand-ivory hover:bg-brand-lightGray dark:hover:bg-brand-purple-surface"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-brand-lightGray dark:border-brand-purple-surface bg-brand-ivory dark:bg-brand-purple-night px-4 pt-3 pb-6 space-y-3">
          <Link
            href="#workspace"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-brand-charcoal dark:text-brand-ivory hover:bg-brand-softPurple dark:hover:bg-brand-purple-surface"
          >
            {t.navWorkspace}
          </Link>
          <Link
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-brand-charcoal dark:text-brand-ivory hover:bg-brand-softPurple dark:hover:bg-brand-purple-surface"
          >
            {t.navFeatures}
          </Link>
          <Link
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-brand-charcoal dark:text-brand-ivory hover:bg-brand-softPurple dark:hover:bg-brand-purple-surface"
          >
            {t.navHowItWorks}
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-brand-charcoal dark:text-brand-ivory hover:bg-brand-softPurple dark:hover:bg-brand-purple-surface"
          >
            {t.navAbout}
          </Link>
          <Link
            href="/privacy"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-brand-charcoal dark:text-brand-ivory hover:bg-brand-softPurple dark:hover:bg-brand-purple-surface"
          >
            {t.navPrivacy}
          </Link>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSettings();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border border-brand-lightGray dark:border-brand-purple-surface rounded-lg bg-white dark:bg-brand-purple-surface"
            >
              <Settings className="w-4 h-4" />
              <span>{t.settingsTitle}</span>
            </button>
            <a
              href="#workspace"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartWriting?.();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-brand-purple-deep rounded-lg"
            >
              <Sparkles className="w-4 h-4 text-brand-gold-soft" />
              <span>{t.startWriting}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
