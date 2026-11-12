'use client';

import React, { useState } from 'react';
import { translations } from '@/lib/i18n';
import { Language, EnglishVariant } from '@/lib/types';
import { X, Key, Shield, Globe, Check } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  englishVariant: EnglishVariant;
  onSaveVariant: (v: EnglishVariant) => void;
  userApiKey: string;
  onSaveApiKey: (key: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  lang,
  englishVariant,
  onSaveVariant,
  userApiKey,
  onSaveApiKey,
}) => {
  const t = translations[lang];
  const [apiKey, setApiKey] = useState(userApiKey);
  const [variant, setVariant] = useState<EnglishVariant>(englishVariant);
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveVariant(variant);
    onSaveApiKey(apiKey.trim());
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-lg bg-white dark:bg-brand-purple-surface rounded-2xl border border-brand-lightGray dark:border-brand-purple-surface/80 shadow-elevated p-6 space-y-6"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-brand-lightGray dark:border-brand-purple-surface">
          <div>
            <h3 className="text-lg font-bold text-brand-purple-deep dark:text-brand-ivory font-arabic">
              {t.settingsTitle}
            </h3>
            <p className="text-xs text-brand-muted dark:text-brand-ivory/60 mt-0.5">
              {t.settingsDesc}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-brand-muted hover:text-brand-charcoal dark:hover:text-white hover:bg-brand-lightGray dark:hover:bg-brand-purple-surface transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* English Dialect Variant Selection */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-brand-charcoal dark:text-brand-ivory flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-brand-gold-elegant" />
            <span>
              {lang === 'ar' ? 'اللكنة الإنجليزية المعتمدة للتدقيق:' : 'English Linguistic Variant:'}
            </span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setVariant('en-US')}
              className={`p-3 rounded-xl border text-xs font-bold transition-all text-left flex items-center justify-between ${
                variant === 'en-US'
                  ? 'border-brand-purple-deep dark:border-brand-gold-elegant bg-brand-purple-soft/50 dark:bg-brand-purple-surface text-brand-purple-deep dark:text-brand-gold-soft'
                  : 'border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-night/40 text-brand-muted'
              }`}
            >
              <span>{t.englishUs}</span>
              {variant === 'en-US' && <Check className="w-4 h-4 text-brand-gold-elegant" />}
            </button>

            <button
              type="button"
              onClick={() => setVariant('en-GB')}
              className={`p-3 rounded-xl border text-xs font-bold transition-all text-left flex items-center justify-between ${
                variant === 'en-GB'
                  ? 'border-brand-purple-deep dark:border-brand-gold-elegant bg-brand-purple-soft/50 dark:bg-brand-purple-surface text-brand-purple-deep dark:text-brand-gold-soft'
                  : 'border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-night/40 text-brand-muted'
              }`}
            >
              <span>{t.englishGb}</span>
              {variant === 'en-GB' && <Check className="w-4 h-4 text-brand-gold-elegant" />}
            </button>
          </div>
        </div>

        {/* AI Key Config (BYOK) */}
        <div className="space-y-2">
          <label
            htmlFor="api-key-input"
            className="text-xs font-bold text-brand-charcoal dark:text-brand-ivory flex items-center gap-1.5"
          >
            <Key className="w-3.5 h-3.5 text-brand-gold-elegant" />
            <span>{t.aiKeyLabel}</span>
          </label>
          <input
            id="api-key-input"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="AIzaSy... (Google Gemini) or sk-... (OpenAI)"
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-lightGray dark:border-brand-purple-surface bg-brand-ivory/40 dark:bg-brand-purple-night/50 text-brand-charcoal dark:text-brand-ivory text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-gold-elegant placeholder:text-brand-muted/50"
          />
          <div className="p-3 rounded-lg bg-brand-purple-soft/40 dark:bg-brand-purple-night/60 border border-brand-lightGray/80 dark:border-brand-purple-surface flex items-start gap-2 text-[11px] text-brand-muted dark:text-brand-ivory/70 leading-relaxed">
            <Shield className="w-4 h-4 text-brand-gold-elegant flex-shrink-0 mt-0.5" />
            <span>{t.aiKeyHint}</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-brand-lightGray dark:border-brand-purple-surface flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-brand-lightGray dark:border-brand-purple-surface text-brand-muted hover:text-brand-charcoal dark:hover:text-white transition-colors"
          >
            {t.close}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold rounded-lg bg-brand-purple-deep hover:bg-brand-purple-dark text-white shadow-card transition-all"
          >
            {saved ? (
              <>
                <Check className="w-3.5 h-3.5 text-brand-gold-soft" />
                <span>{lang === 'ar' ? 'تم الحفظ!' : 'Saved!'}</span>
              </>
            ) : (
              <span>{t.saveSettings}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
