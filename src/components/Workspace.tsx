'use client';

import React, { useState, useEffect } from 'react';
import { translations } from '@/lib/i18n';
import { Language, EnglishVariant, EditorAction, LinguisticIssue, TextStatistics } from '@/lib/types';
import { calculateTextStatistics } from '@/lib/textStatistics';
import { isArabicText } from '@/lib/arabicEngine';
import { CorrectionsList } from './CorrectionsList';
import {
  CheckCheck,
  Wand2,
  Sparkles,
  BarChart2,
  Copy,
  Check,
  RotateCcw,
  Languages,
  Clock,
  Cpu,
  FileText,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';

interface WorkspaceProps {
  lang: Language;
  englishVariant: EnglishVariant;
  userApiKey?: string;
  onOpenSettings: () => void;
}

export const Workspace: React.FC<WorkspaceProps> = ({
  lang,
  englishVariant,
  userApiKey,
  onOpenSettings,
}) => {
  const t = translations[lang];

  // Editor states
  const [inputText, setInputText] = useState<string>('');
  const [outputText, setOutputText] = useState<string>('');
  const [selectedLang, setSelectedLang] = useState<'auto' | 'ar' | 'en'>('auto');
  const [detectedLang, setDetectedLang] = useState<Language>('ar');
  const [activeTab, setActiveTab] = useState<'final' | 'diff' | 'issues' | 'statistics'>('final');

  // Processing states
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [lastAction, setLastAction] = useState<EditorAction | null>(null);
  const [issues, setIssues] = useState<LinguisticIssue[]>([]);
  const [engineUsed, setEngineUsed] = useState<string>('');
  const [processingTimeMs, setProcessingTimeMs] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  // Live text statistics of current input
  const [liveStats, setLiveStats] = useState<TextStatistics>(calculateTextStatistics(''));

  // Update statistics and detected language as user types
  useEffect(() => {
    const stats = calculateTextStatistics(inputText);
    setLiveStats(stats);

    if (inputText.trim()) {
      const isAr = isArabicText(inputText);
      setDetectedLang(isAr ? 'ar' : 'en');
    }
  }, [inputText]);

  // Determine text direction for input
  const inputDirection =
    selectedLang === 'ar'
      ? 'rtl'
      : selectedLang === 'en'
      ? 'ltr'
      : detectedLang === 'ar'
      ? 'rtl'
      : 'ltr';

  // Sample texts for quick demonstration
  const loadArabicSample = () => {
    setInputText(
      'إنشاء الله سوف نذهب الي الجامعه غدا ، وقام الباحث بكتابة دراسه هامه عن الانترنت والادارة ، ولم يفعلون ذلك من ثم عادوا .'
    );
    setSelectedLang('ar');
    setOutputText('');
    setIssues([]);
    setErrorMsg(null);
  };

  const loadEnglishSample = () => {
    setInputText(
      'This is an test of the writting assistant. It have several mistakes due to the fact that grammar is hard to master.'
    );
    setSelectedLang('en');
    setOutputText('');
    setIssues([]);
    setErrorMsg(null);
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setIssues([]);
    setErrorMsg(null);
    setEngineUsed('');
  };

  const handleCopy = async () => {
    const textToCopy = outputText || inputText;
    if (!textToCopy) return;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = textToCopy;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  // 1. Correct Text Action
  const handleCorrect = async () => {
    if (!inputText.trim()) {
      setErrorMsg(t.emptyInputWarning);
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    setLastAction('correct');

    try {
      const res = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText,
          language: selectedLang === 'auto' ? detectedLang : selectedLang,
          englishVariant,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to check text');

      setOutputText(data.processedText);
      setIssues(data.issues || []);
      setEngineUsed(data.engineUsed);
      setProcessingTimeMs(data.processingTimeMs);
      setActiveTab(data.issues && data.issues.length > 0 ? 'issues' : 'final');
    } catch (err: any) {
      setErrorMsg(err.message || 'Error occurred while processing');
    } finally {
      setIsProcessing(false);
    }
  };

  // 2. Diacritize Arabic Action (Tashkeel)
  const handleDiacritize = async () => {
    if (!inputText.trim()) {
      setErrorMsg(t.emptyInputWarning);
      return;
    }

    if (!isArabicText(inputText) && selectedLang !== 'ar') {
      setErrorMsg(
        lang === 'ar'
          ? 'التشكيل بالحركات مخصص للنصوص العربية فقط.'
          : 'Arabic diacritization (Tashkeel) is available for Arabic text only.'
      );
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    setLastAction('diacritize');

    try {
      const res = await fetch('/api/diacritize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to diacritize');

      setOutputText(data.processedText);
      setIssues([]);
      setEngineUsed(data.engineUsed);
      setProcessingTimeMs(data.processingTimeMs);
      setActiveTab('final');
    } catch (err: any) {
      setErrorMsg(err.message || 'Error occurred during diacritization');
    } finally {
      setIsProcessing(false);
    }
  };

  // 3. Improve Writing Action
  const handleImprove = async () => {
    if (!inputText.trim()) {
      setErrorMsg(t.emptyInputWarning);
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    setLastAction('improve');

    try {
      const res = await fetch('/api/improve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText,
          userApiKey: userApiKey?.startsWith('AIza') ? userApiKey : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to improve writing');

      setOutputText(data.processedText);
      setEngineUsed(data.engineUsed);
      setProcessingTimeMs(data.processingTimeMs);
      setActiveTab('final');
    } catch (err: any) {
      setErrorMsg(err.message || 'Error occurred during style refinement');
    } finally {
      setIsProcessing(false);
    }
  };

  // 4. Analyze Text Action
  const handleAnalyze = async () => {
    if (!inputText.trim()) {
      setErrorMsg(t.emptyInputWarning);
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    setLastAction('analyze');

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText,
          language: selectedLang === 'auto' ? detectedLang : selectedLang,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to analyze text');

      setOutputText(inputText);
      setEngineUsed('DEQQA Comprehensive Linguistic Metrics Analyzer');
      setProcessingTimeMs(data.processingTimeMs);
      setActiveTab('statistics');
    } catch (err: any) {
      setErrorMsg(err.message || 'Error during analysis');
    } finally {
      setIsProcessing(false);
    }
  };

  // Render visual difference between original and output
  const renderDiff = () => {
    if (!outputText || outputText === inputText) {
      return (
        <div className="p-6 text-center text-brand-muted dark:text-brand-ivory/60 text-sm">
          {lang === 'ar'
            ? 'لا توجد فروقات ملحوظة بين النص الأصلي والناتج.'
            : 'No textual modifications between original and processed output.'}
        </div>
      );
    }

    const inWords = inputText.split(/(\s+)/);
    const outWords = outputText.split(/(\s+)/);

    return (
      <div className="p-4 space-y-4 font-mono text-sm leading-relaxed" dir={inputDirection}>
        <div>
          <span className="text-xs font-bold text-brand-muted uppercase tracking-wider block mb-1">
            {t.originalTextLabel}
          </span>
          <div className="p-3 bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg whitespace-pre-wrap text-brand-charcoal dark:text-brand-ivory">
            {inWords.map((w, idx) => {
              const changed = !outWords.includes(w) && w.trim() !== '';
              return changed ? (
                <mark
                  key={idx}
                  className="bg-red-200 dark:bg-red-900/60 text-red-900 dark:text-red-200 line-through px-1 rounded mx-0.5"
                >
                  {w}
                </mark>
              ) : (
                <span key={idx}>{w}</span>
              );
            })}
          </div>
        </div>

        <div>
          <span className="text-xs font-bold text-brand-muted uppercase tracking-wider block mb-1">
            {t.correctedTextLabel}
          </span>
          <div className="p-3 bg-green-50/50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/50 rounded-lg whitespace-pre-wrap text-brand-charcoal dark:text-brand-ivory">
            {outWords.map((w, idx) => {
              const changed = !inWords.includes(w) && w.trim() !== '';
              return changed ? (
                <mark
                  key={idx}
                  className="bg-green-200 dark:bg-green-900/60 text-green-900 dark:text-green-200 font-bold px-1 rounded mx-0.5"
                >
                  {w}
                </mark>
              ) : (
                <span key={idx}>{w}</span>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="workspace" className="py-8 md:py-12 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Workspace Card Frame */}
        <div className="bg-white dark:bg-brand-purple-surface/70 rounded-2xl border border-brand-lightGray dark:border-brand-purple-surface shadow-elevated overflow-hidden transition-all">
          {/* Top Control Bar */}
          <div className="px-5 py-4 border-b border-brand-lightGray dark:border-brand-purple-surface bg-brand-ivory/50 dark:bg-brand-purple-night/40 flex flex-wrap items-center justify-between gap-3">
            {/* Language Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-brand-muted dark:text-brand-ivory/70 flex items-center gap-1">
                <Languages className="w-3.5 h-3.5 text-brand-gold-elegant" />
                <span className="hidden sm:inline">{lang === 'ar' ? 'لغة النص:' : 'Language:'}</span>
              </span>

              <div className="inline-flex rounded-lg border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface p-0.5 shadow-subtle text-xs font-semibold">
                <button
                  onClick={() => setSelectedLang('auto')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    selectedLang === 'auto'
                      ? 'bg-brand-purple-deep text-white shadow-sm'
                      : 'text-brand-charcoal dark:text-brand-ivory hover:text-brand-purple-deep'
                  }`}
                >
                  {t.autoDetect}
                </button>
                <button
                  onClick={() => setSelectedLang('ar')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    selectedLang === 'ar'
                      ? 'bg-brand-purple-deep text-white shadow-sm'
                      : 'text-brand-charcoal dark:text-brand-ivory hover:text-brand-purple-deep'
                  }`}
                >
                  {t.arabic}
                </button>
                <button
                  onClick={() => setSelectedLang('en')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    selectedLang === 'en'
                      ? 'bg-brand-purple-deep text-white shadow-sm'
                      : 'text-brand-charcoal dark:text-brand-ivory hover:text-brand-purple-deep'
                  }`}
                >
                  {t.english}
                </button>
              </div>

              {/* Detected Indicator Badge */}
              {selectedLang === 'auto' && inputText.trim() && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-brand-purple-soft dark:bg-brand-purple-surface text-brand-purple-deep dark:text-brand-gold-soft border border-brand-purple-deep/10">
                  {detectedLang === 'ar' ? 'تم الكشف: العربية' : 'Detected: English'}
                </span>
              )}
            </div>

            {/* Quick Demo Samples & Clear */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-brand-muted dark:text-brand-ivory/60 hidden md:inline">
                {lang === 'ar' ? 'جرّب نموذجاً:' : 'Try a sample:'}
              </span>
              <button
                onClick={loadArabicSample}
                className="text-xs px-2.5 py-1 rounded-md border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface hover:border-brand-gold-elegant transition-colors text-brand-charcoal dark:text-brand-ivory"
              >
                {lang === 'ar' ? 'عربي (أخطاء شائعة)' : 'Arabic Sample'}
              </button>
              <button
                onClick={loadEnglishSample}
                className="text-xs px-2.5 py-1 rounded-md border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface hover:border-brand-gold-elegant transition-colors text-brand-charcoal dark:text-brand-ivory"
              >
                {lang === 'ar' ? 'إنجليزي (قواعد وإملاء)' : 'English Sample'}
              </button>
              {inputText && (
                <button
                  onClick={handleClear}
                  className="p-1.5 rounded-md text-brand-muted hover:text-brand-error transition-colors"
                  title={t.clearText}
                  aria-label={t.clearText}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Editor Grid: Split Input & Output */}
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-brand-lightGray dark:divide-brand-purple-surface min-h-[460px]">
            {/* Input Column */}
            <div className="flex flex-col p-5 bg-white dark:bg-transparent">
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="text-input"
                  className="text-xs font-bold text-brand-charcoal dark:text-brand-ivory flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-brand-gold-elegant" />
                  <span>{t.originalTextLabel}</span>
                </label>
                <div className="flex items-center gap-3 text-xs text-brand-muted dark:text-brand-ivory/60">
                  <span>
                    {liveStats.words} {t.wordCount}
                  </span>
                  <span>•</span>
                  <span>
                    {liveStats.charactersWithoutSpaces} {t.charCount}
                  </span>
                </div>
              </div>

              <textarea
                id="text-input"
                dir={inputDirection}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  selectedLang === 'ar' || detectedLang === 'ar'
                    ? t.inputPlaceholderAr
                    : t.inputPlaceholderEn
                }
                className="w-full flex-1 p-4 rounded-xl border border-brand-lightGray dark:border-brand-purple-surface/70 bg-brand-ivory/30 dark:bg-brand-purple-night/40 text-brand-charcoal dark:text-brand-ivory focus:outline-none focus:ring-2 focus:ring-brand-gold-elegant font-arabic text-base sm:text-lg leading-relaxed resize-none transition-all placeholder:text-brand-muted/50"
                rows={12}
              />

              {/* Bottom Quick Metrics Bar */}
              <div className="mt-3 pt-3 border-t border-brand-lightGray/60 dark:border-brand-purple-surface/50 flex items-center justify-between text-xs text-brand-muted dark:text-brand-ivory/60 flex-wrap gap-2">
                <div className="flex items-center gap-4">
                  <span>
                    {t.sentenceCount}: <strong className="text-brand-charcoal dark:text-brand-ivory">{liveStats.sentences}</strong>
                  </span>
                  <span>
                    {t.readingTime}: <strong className="text-brand-charcoal dark:text-brand-ivory">{liveStats.estimatedReadingTimeSeconds} {t.seconds}</strong>
                  </span>
                  <span>
                    {t.readabilityScore}: <strong className="text-brand-charcoal dark:text-brand-ivory">{liveStats.readabilityScore}/100</strong>
                  </span>
                </div>

                <div className="text-[11px] text-brand-gold-dark dark:text-brand-gold-soft font-semibold">
                  {lang === 'ar' ? 'خصوصية تامة: معالجة فورية دون تخزين' : 'Zero data persistence'}
                </div>
              </div>
            </div>

            {/* Output Column */}
            <div className="flex flex-col p-5 bg-brand-ivory/20 dark:bg-brand-purple-night/20">
              {/* Output Tabs & Copy */}
              <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                <div className="inline-flex rounded-lg border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface p-0.5 text-xs font-semibold">
                  <button
                    onClick={() => setActiveTab('final')}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeTab === 'final'
                        ? 'bg-brand-purple-deep text-white shadow-sm'
                        : 'text-brand-charcoal dark:text-brand-ivory hover:text-brand-purple-deep'
                    }`}
                  >
                    {t.tabFinal}
                  </button>
                  <button
                    onClick={() => setActiveTab('diff')}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeTab === 'diff'
                        ? 'bg-brand-purple-deep text-white shadow-sm'
                        : 'text-brand-charcoal dark:text-brand-ivory hover:text-brand-purple-deep'
                    }`}
                  >
                    {t.tabDiff}
                  </button>
                  <button
                    onClick={() => setActiveTab('issues')}
                    className={`px-3 py-1 rounded-md transition-all relative ${
                      activeTab === 'issues'
                        ? 'bg-brand-purple-deep text-white shadow-sm'
                        : 'text-brand-charcoal dark:text-brand-ivory hover:text-brand-purple-deep'
                    }`}
                  >
                    <span>{t.tabIssues}</span>
                    {issues.length > 0 && (
                      <span className="ml-1.5 px-1.5 py-0.2 text-[10px] rounded-full bg-brand-gold-elegant text-brand-purple-dark font-bold">
                        {issues.length}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('statistics')}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeTab === 'statistics'
                        ? 'bg-brand-purple-deep text-white shadow-sm'
                        : 'text-brand-charcoal dark:text-brand-ivory hover:text-brand-purple-deep'
                    }`}
                  >
                    {t.tabStatistics}
                  </button>
                </div>

                {/* Copy Button */}
                <button
                  onClick={handleCopy}
                  disabled={!outputText && !inputText}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                    copied
                      ? 'bg-brand-success text-white border-brand-success'
                      : 'border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface text-brand-charcoal dark:text-brand-ivory hover:border-brand-gold-elegant'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t.copiedSuccess}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-brand-gold-elegant" />
                      <span>{t.copyText}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Output Content Area */}
              <div className="flex-1 rounded-xl border border-brand-lightGray dark:border-brand-purple-surface/70 bg-white dark:bg-brand-purple-surface/40 overflow-y-auto p-4 min-h-[300px]">
                {isProcessing ? (
                  <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center p-8">
                    <div className="w-10 h-10 border-4 border-brand-purple-deep dark:border-brand-gold-soft border-t-transparent rounded-full animate-spin mb-4" />
                    <p className="text-sm font-semibold text-brand-charcoal dark:text-brand-ivory">
                      {t.processing}
                    </p>
                    <p className="text-xs text-brand-muted dark:text-brand-ivory/60 mt-1">
                      {lang === 'ar' ? 'فحص نحوي، إملائي، وأسلوبي دقيق' : 'Applying rigorous linguistic rules'}
                    </p>
                  </div>
                ) : errorMsg ? (
                  <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/40 border border-brand-error/40 text-brand-error flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold">{lang === 'ar' ? 'تنبيه' : 'Notice'}</p>
                      <p className="text-xs mt-0.5">{errorMsg}</p>
                    </div>
                  </div>
                ) : activeTab === 'final' ? (
                  <div
                    dir={inputDirection}
                    className="font-arabic text-base sm:text-lg leading-relaxed whitespace-pre-wrap text-brand-charcoal dark:text-brand-ivory"
                  >
                    {outputText || (
                      <span className="text-brand-muted/50 italic text-sm">
                        {lang === 'ar'
                          ? 'ستظهر النتيجة المعالجة هنا بدقة بعد اختيار الإجراء من الشريط أدناه.'
                          : 'Processed result will appear here after selecting an action below.'}
                      </span>
                    )}
                  </div>
                ) : activeTab === 'diff' ? (
                  renderDiff()
                ) : activeTab === 'issues' ? (
                  <CorrectionsList issues={issues} lang={lang} />
                ) : (
                  /* Statistics View */
                  <div className="space-y-4 p-2">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div className="p-3 rounded-lg bg-brand-ivory dark:bg-brand-purple-night/60 border border-brand-lightGray dark:border-brand-purple-surface">
                        <span className="text-xs text-brand-muted dark:text-brand-ivory/60 block mb-0.5">
                          {t.wordCount}
                        </span>
                        <span className="text-xl font-bold text-brand-purple-deep dark:text-brand-gold-soft">
                          {liveStats.words}
                        </span>
                      </div>
                      <div className="p-3 rounded-lg bg-brand-ivory dark:bg-brand-purple-night/60 border border-brand-lightGray dark:border-brand-purple-surface">
                        <span className="text-xs text-brand-muted dark:text-brand-ivory/60 block mb-0.5">
                          {t.charCount}
                        </span>
                        <span className="text-xl font-bold text-brand-purple-deep dark:text-brand-gold-soft">
                          {liveStats.charactersWithoutSpaces}
                        </span>
                      </div>
                      <div className="p-3 rounded-lg bg-brand-ivory dark:bg-brand-purple-night/60 border border-brand-lightGray dark:border-brand-purple-surface">
                        <span className="text-xs text-brand-muted dark:text-brand-ivory/60 block mb-0.5">
                          {t.sentenceCount}
                        </span>
                        <span className="text-xl font-bold text-brand-purple-deep dark:text-brand-gold-soft">
                          {liveStats.sentences}
                        </span>
                      </div>
                      <div className="p-3 rounded-lg bg-brand-ivory dark:bg-brand-purple-night/60 border border-brand-lightGray dark:border-brand-purple-surface">
                        <span className="text-xs text-brand-muted dark:text-brand-ivory/60 block mb-0.5">
                          {t.readingTime}
                        </span>
                        <span className="text-xl font-bold text-brand-purple-deep dark:text-brand-gold-soft">
                          {liveStats.estimatedReadingTimeSeconds} {t.seconds}
                        </span>
                      </div>
                      <div className="p-3 rounded-lg bg-brand-ivory dark:bg-brand-purple-night/60 border border-brand-lightGray dark:border-brand-purple-surface">
                        <span className="text-xs text-brand-muted dark:text-brand-ivory/60 block mb-0.5">
                          {t.readabilityScore}
                        </span>
                        <span className="text-xl font-bold text-brand-purple-deep dark:text-brand-gold-soft">
                          {liveStats.readabilityScore}/100
                        </span>
                      </div>
                      <div className="p-3 rounded-lg bg-brand-ivory dark:bg-brand-purple-night/60 border border-brand-lightGray dark:border-brand-purple-surface">
                        <span className="text-xs text-brand-muted dark:text-brand-ivory/60 block mb-0.5">
                          {t.lexicalRichness}
                        </span>
                        <span className="text-xl font-bold text-brand-purple-deep dark:text-brand-gold-soft">
                          {(liveStats.lexicalDiversity * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Engine Status & Latency Transparency */}
              {engineUsed && (
                <div className="mt-3 pt-2 border-t border-brand-lightGray/60 dark:border-brand-purple-surface/50 flex items-center justify-between text-[11px] text-brand-muted dark:text-brand-ivory/60 flex-wrap gap-2">
                  <div className="flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-brand-gold-elegant" />
                    <span>{t.engineUsedLabel}</span>
                    <strong className="text-brand-charcoal dark:text-brand-ivory">{engineUsed}</strong>
                  </div>
                  {processingTimeMs > 0 && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-brand-gold-dark" />
                      <span>{processingTimeMs} ms</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="px-5 py-4 bg-brand-ivory dark:bg-brand-purple-night/80 border-t border-brand-lightGray dark:border-brand-purple-surface flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* 1. Correct Text */}
              <button
                onClick={handleCorrect}
                disabled={isProcessing || !inputText.trim()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-brand-purple-deep hover:bg-brand-purple-dark text-white shadow-card transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
              >
                <CheckCheck className="w-4 h-4 text-brand-gold-soft" />
                <span>{t.actionCorrect}</span>
              </button>

              {/* 2. Diacritize Arabic (Tashkeel) */}
              <button
                onClick={handleDiacritize}
                disabled={isProcessing || !inputText.trim()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface text-brand-charcoal dark:text-brand-ivory hover:border-brand-gold-elegant transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 shadow-subtle"
                title={lang === 'ar' ? 'تشكيل النص العربي بالحركات التامة' : 'Vocalize Arabic text'}
              >
                <Wand2 className="w-4 h-4 text-brand-gold-elegant" />
                <span>{t.actionDiacritize}</span>
              </button>

              {/* 3. Improve Writing (Clarity & Style) */}
              <button
                onClick={handleImprove}
                disabled={isProcessing || !inputText.trim()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface text-brand-charcoal dark:text-brand-ivory hover:border-brand-gold-elegant transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 shadow-subtle"
              >
                <Sparkles className="w-4 h-4 text-brand-gold-elegant" />
                <span>{t.actionImprove}</span>
              </button>

              {/* 4. Analyze Text */}
              <button
                onClick={handleAnalyze}
                disabled={isProcessing || !inputText.trim()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-brand-lightGray dark:border-brand-purple-surface bg-white dark:bg-brand-purple-surface text-brand-charcoal dark:text-brand-ivory hover:border-brand-gold-elegant transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 shadow-subtle"
              >
                <BarChart2 className="w-4 h-4 text-brand-gold-elegant" />
                <span>{t.actionAnalyze}</span>
              </button>
            </div>

            {/* Optional AI Key note */}
            <div className="flex items-center gap-2 text-xs text-brand-muted dark:text-brand-ivory/60">
              <Lightbulb className="w-3.5 h-3.5 text-brand-gold-elegant" />
              <span>
                {userApiKey
                  ? lang === 'ar'
                    ? 'الذكاء الاصطناعي التوليدي مفعّل'
                    : 'Generative AI key active'
                  : lang === 'ar'
                  ? 'يعمل بالمحركات المجانية المفتوحة'
                  : 'Powered by 100% free open NLP engines'}
              </span>
              <button
                onClick={onOpenSettings}
                className="text-brand-purple-deep dark:text-brand-gold-soft underline text-[11px] font-semibold hover:text-brand-gold-dark"
              >
                {lang === 'ar' ? 'تخصيص' : 'Settings'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
