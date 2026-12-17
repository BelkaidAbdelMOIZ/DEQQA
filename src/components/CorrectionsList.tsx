'use client';

import React from 'react';
import { LinguisticIssue, Language } from '@/lib/types';
import { translations } from '@/lib/i18n';
import { Check, Lightbulb, AlertCircle, ArrowRight, ArrowLeft, HelpCircle } from 'lucide-react';

interface CorrectionsListProps {
  issues: LinguisticIssue[];
  lang: Language;
  onApplyIssue?: (issue: LinguisticIssue) => void;
}

export const CorrectionsList: React.FC<CorrectionsListProps> = ({ issues, lang }) => {
  const t = translations[lang];
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  if (!issues || issues.length === 0) {
    return (
      <div className="p-8 text-center bg-white dark:bg-brand-purple-surface/40 rounded-xl border border-brand-lightGray dark:border-brand-purple-surface">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-brand-success/10 flex items-center justify-center text-brand-success">
          <Check className="w-6 h-6" />
        </div>
        <h4 className="text-base font-bold text-brand-charcoal dark:text-brand-ivory mb-1">
          {t.noIssuesFound}
        </h4>
        <p className="text-xs text-brand-muted dark:text-brand-ivory/60 max-w-md mx-auto">
          {isAr
            ? 'لم تكتشف القواعد الحالية أخطاء. هذا لا يعني أن النص خالٍ منها.'
            : 'The current rules found nothing. This does not mean the text is error-free.'}
        </p>
      </div>
    );
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'spelling':
        return {
          label: t.catSpelling,
          bg: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300 dark:border-amber-800',
        };
      case 'grammar':
        return {
          label: t.catGrammar,
          bg: 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300 border-red-300 dark:border-red-800',
        };
      case 'punctuation':
        return {
          label: t.catPunctuation,
          bg: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-300 dark:border-blue-800',
        };
      case 'style':
      case 'clunky_phrase':
        return {
          label: t.catStyle,
          bg: 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border-purple-300 dark:border-purple-800',
        };
      case 'typography':
        return {
          label: t.catTypography,
          bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
        };
      default:
        return {
          label: category,
          bg: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border-gray-300',
        };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-brand-lightGray dark:border-brand-purple-surface">
        <h3 className="text-sm font-bold text-brand-purple-deep dark:text-brand-gold-soft flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-brand-gold-elegant" />
          <span>{t.issuesFoundTitle}</span>
          <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-brand-purple-deep text-white dark:bg-brand-gold-elegant dark:text-brand-purple-dark">
            {issues.length}
          </span>
        </h3>
        <span className="text-xs text-brand-muted dark:text-brand-ivory/60">
          {isAr ? 'اضغط للمطالعة والتعلم' : 'Educational feedback cards'}
        </span>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
        {issues.map((issue, index) => {
          const badge = getCategoryBadge(issue.category);
          const issueMsg = isAr ? issue.message.ar : issue.message.en;
          const explanation = issue.explanation
            ? isAr
              ? issue.explanation.ar
              : issue.explanation.en
            : null;
          const howToAvoid = issue.howToAvoid
            ? isAr
              ? issue.howToAvoid.ar
              : issue.howToAvoid.en
            : null;

          return (
            <div
              key={issue.id || index}
              className="p-4 rounded-xl bg-white dark:bg-brand-purple-surface/50 border border-brand-lightGray dark:border-brand-purple-surface shadow-subtle hover:border-brand-gold-elegant/60 transition-all text-left"
              dir={isAr ? 'rtl' : 'ltr'}
            >
              {/* Header with category and original vs replacement */}
              <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${badge.bg}`}
                >
                  {badge.label}
                </span>

                <span className="text-[11px] font-semibold text-brand-muted dark:text-brand-ivory/70">
                  {issue.confidence === 'medium'
                    ? isAr
                      ? 'اقتراح لم يُطبَّق: راجع السياق'
                      : 'Suggestion, not applied: check the context'
                    : isAr
                    ? 'طُبِّق'
                    : 'Applied'}
                </span>

                {issue.ruleId && (
                  <span className="text-[10px] text-brand-muted dark:text-brand-ivory/50 font-mono">
                    {issue.ruleId}
                  </span>
                )}
              </div>

              {/* Transformation snippet */}
              <div className="flex items-center gap-2.5 my-2.5 p-2 rounded-lg bg-brand-ivory dark:bg-brand-purple-night/60 border border-brand-lightGray dark:border-brand-purple-surface/80">
                <span className={`${issue.confidence === 'medium' ? '' : 'line-through '}text-sm font-semibold text-brand-error/90 bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded`}>
                  {issue.originalText}
                </span>
                <ArrowIcon className="w-3.5 h-3.5 text-brand-gold-dark dark:text-brand-gold-soft flex-shrink-0" />
                <span className="text-sm font-bold text-brand-success bg-green-50 dark:bg-green-950/40 px-2 py-0.5 rounded">
                  {issue.replacement}
                </span>
              </div>

              {/* Message */}
              <p className="text-xs font-semibold text-brand-charcoal dark:text-brand-ivory mb-2">
                {issueMsg}
              </p>

              {/* Educational Explanation */}
              {explanation && (
                <div className="mt-2.5 pt-2.5 border-t border-brand-lightGray/70 dark:border-brand-purple-surface/60 space-y-2">
                  <div className="flex items-start gap-1.5 text-[11px] text-brand-charcoal/90 dark:text-brand-ivory/80 leading-relaxed">
                    <HelpCircle className="w-3.5 h-3.5 text-brand-gold-elegant flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-brand-purple-deep dark:text-brand-gold-soft mr-1">
                        {t.whyChanged}
                      </span>
                      <span>{explanation}</span>
                    </div>
                  </div>

                  {/* How to Avoid */}
                  {howToAvoid && (
                    <div className="flex items-start gap-1.5 text-[11px] text-brand-muted dark:text-brand-ivory/70 leading-relaxed bg-brand-purple-soft/40 dark:bg-brand-purple-surface/30 p-2 rounded-md">
                      <Lightbulb className="w-3.5 h-3.5 text-brand-gold-dark dark:text-brand-gold-soft flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-brand-charcoal dark:text-brand-ivory mr-1">
                          {t.howToAvoid}
                        </span>
                        <span>{howToAvoid}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
