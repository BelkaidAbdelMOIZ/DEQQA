'use client';

import React from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { translations } from '@/lib/i18n';
import { Language } from '@/lib/types';
import { ShieldCheck, Info, FileText } from 'lucide-react';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang];

  return (
    <footer className="bg-white dark:bg-brand-purple-night border-t border-brand-lightGray dark:border-brand-purple-surface py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <BrandLogo size="md" />
            <p className="text-sm text-brand-muted dark:text-brand-ivory/70 max-w-md leading-relaxed">
              {t.footerDesc}
            </p>
            <div className="flex items-center gap-2 text-xs text-brand-gold-dark dark:text-brand-gold-soft font-semibold pt-1">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span>{t.privacyNote}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal dark:text-brand-ivory mb-4">
              {lang === 'ar' ? 'التنقل في الموقع' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="#workspace"
                  className="text-brand-muted dark:text-brand-ivory/70 hover:text-brand-purple-deep dark:hover:text-brand-gold-soft transition-colors flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-brand-gold-elegant" />
                  <span>{t.navWorkspace}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#features"
                  className="text-brand-muted dark:text-brand-ivory/70 hover:text-brand-purple-deep dark:hover:text-brand-gold-soft transition-colors"
                >
                  {t.navFeatures}
                </Link>
              </li>
              <li>
                <Link
                  href="#how-it-works"
                  className="text-brand-muted dark:text-brand-ivory/70 hover:text-brand-purple-deep dark:hover:text-brand-gold-soft transition-colors"
                >
                  {t.navHowItWorks}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Product Information */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal dark:text-brand-ivory mb-4">
              {lang === 'ar' ? 'المنظومة والشفافية' : 'Platform & Legal'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-brand-muted dark:text-brand-ivory/70 hover:text-brand-purple-deep dark:hover:text-brand-gold-soft transition-colors flex items-center gap-1.5"
                >
                  <Info className="w-3.5 h-3.5 text-brand-gold-elegant" />
                  <span>{t.aboutDeqqa}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-brand-muted dark:text-brand-ivory/70 hover:text-brand-purple-deep dark:hover:text-brand-gold-soft transition-colors flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-gold-elegant" />
                  <span>{t.privacyPolicy}</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-brand-lightGray dark:border-brand-purple-surface/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-muted dark:text-brand-ivory/60">
          <p>{t.allRightsReserved}</p>
          <p className="font-semibold text-brand-purple-deep dark:text-brand-gold-soft">
            DEQQA (دقّة) — {lang === 'ar' ? 'اكتب بدقّة' : 'Write with precision.'}
          </p>
        </div>
      </div>
    </footer>
  );
};
