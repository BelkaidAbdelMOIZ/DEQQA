import { EnglishVariant, IssueCategory, LinguisticIssue } from './types';

interface LanguageToolMatch {
  message: string;
  shortMessage?: string;
  offset: number;
  length: number;
  replacements: Array<{ value: string }>;
  rule: {
    id: string;
    description: string;
    issueType: string;
    category: {
      id: string;
      name: string;
    };
    urls?: Array<{ value: string }>;
  };
  context: {
    text: string;
    offset: number;
    length: number;
  };
}

export async function checkEnglishWithLanguageTool(
  text: string,
  variant: EnglishVariant = 'en-US'
): Promise<{ correctedText: string; issues: LinguisticIssue[]; engineUsed: string }> {
  if (!text || text.trim() === '') {
    return { correctedText: text, issues: [], engineUsed: 'LanguageTool' };
  }

  try {
    const params = new URLSearchParams();
    params.append('text', text);
    params.append('language', variant);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    const response = await fetch('https://api.languagetool.org/v2/check', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json',
      },
      body: params.toString(),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`LanguageTool returned status ${response.status}`);
    }

    const data = await response.json();
    const matches: LanguageToolMatch[] = data.matches || [];

    const issues: LinguisticIssue[] = [];
    let correctedText = text;

    // Apply replacements from right to left so offsets remain accurate
    const sortedMatches = [...matches].sort((a, b) => b.offset - a.offset);

    for (const match of sortedMatches) {
      const originalText = text.substring(match.offset, match.offset + match.length);
      const replacement = match.replacements.length > 0 ? match.replacements[0].value : originalText;

      let category: IssueCategory = 'grammar';
      const catId = match.rule?.category?.id?.toUpperCase() || '';
      const issueType = match.rule?.issueType?.toLowerCase() || '';

      if (issueType.includes('misspelling') || catId.includes('TYPO') || catId.includes('SPELL')) {
        category = 'spelling';
      } else if (catId.includes('PUNCTUATION')) {
        category = 'punctuation';
      } else if (catId.includes('STYLE') || catId.includes('REDUNDANCY')) {
        category = 'style';
      } else if (catId.includes('TYPOGRAPHY')) {
        category = 'typography';
      }

      issues.push({
        id: `LT_${match.rule?.id || 'ERR'}_${match.offset}`,
        category,
        offset: match.offset,
        length: match.length,
        originalText,
        replacement,
        message: {
          en: match.message || match.shortMessage || 'Grammar or spelling issue detected.',
          ar: translateLtMessageToArabic(match.message, category),
        },
        explanation: {
          en: match.rule?.description || match.message,
          ar: `قاعدة لغوية: ${match.rule?.description || 'تصويب نحوي أو إملائي باللغة الإنجليزية.'}`,
        },
        ruleId: match.rule?.id,
        ruleCategory: match.rule?.category?.name,
        howToAvoid: {
          en: `Review subject-verb agreement, article placement, and spelling conventions in ${variant === 'en-GB' ? 'British' : 'American'} English.`,
          ar: `انتبه لقواعد التوافق النحوي واستخدام أدوات التعريف والتنكير وفق قواعد الإنجليزية ${variant === 'en-GB' ? 'البريطانية' : 'الأمريكية'}.`,
        },
      });

      if (replacement !== originalText) {
        correctedText =
          correctedText.substring(0, match.offset) +
          replacement +
          correctedText.substring(match.offset + match.length);
      }
    }

    // Sort issues back chronologically from start to end of text
    issues.sort((a, b) => a.offset - b.offset);

    return {
      correctedText,
      issues,
      engineUsed: `LanguageTool Engine (${variant})`,
    };
  } catch (error) {
    // If LanguageTool is unreachable or times out, perform robust offline heuristic checks
    return fallbackEnglishCheck(text, variant);
  }
}

function translateLtMessageToArabic(msg: string, category: IssueCategory): string {
  if (category === 'spelling') {
    return 'خطأ إملائي محتمل، يُقترح استخدام الكلمة البديلة الموضحة.';
  }
  if (category === 'punctuation') {
    return 'ملاحظة ترقيمية: تصويب علامات الترقيم أو المسافات المحيطة بها.';
  }
  if (category === 'style') {
    return 'تحسين أسلوبي: صياغة أكثر وضوحاً ودقة.';
  }
  return 'ملاحظة نحوية في تركيب الجملة الإنجليزية.';
}

function fallbackEnglishCheck(
  text: string,
  variant: EnglishVariant
): { correctedText: string; issues: LinguisticIssue[]; engineUsed: string } {
  const issues: LinguisticIssue[] = [];
  let correctedText = text;

  // 1. "a" vs "an" rule
  const anRegex = /\b(a)\s+([aeiou][a-z]+)\b/gi;
  let match: RegExpExecArray | null;
  while ((match = anRegex.exec(text)) !== null) {
    // avoid exceptions like 'a university'
    if (!match[2].toLowerCase().startsWith('univ') && !match[2].toLowerCase().startsWith('one')) {
      issues.push({
        id: `FALLBACK_A_AN_${match.index}`,
        category: 'grammar',
        offset: match.index,
        length: match[1].length,
        originalText: match[1],
        replacement: match[1] === 'A' ? 'An' : 'an',
        message: {
          en: `Use "an" instead of "a" before words starting with vowel sounds.`,
          ar: `استخدم "an" بدلاً من "a" قبل الكلمات التي تبدأ بصوت متحرك.`,
        },
        explanation: {
          en: `Indefinite article "an" ensures phonetic smoothness before vowel sounds.`,
          ar: `أداة التنكير "an" تُستخدم لتسهيل النطق الصوتي قبل الحروف الصوتية.`,
        },
        howToAvoid: {
          en: `Listen for vowel phonemes (a, e, i, o, u) at the beginning of the following word.`,
          ar: `تأكد من الحرف الأول في الكلمة التالية؛ إذا كان صوتاً متحركاً استخدم "an".`,
        },
      });
    }
  }

  // 2. Double spaces
  const doubleSpaceRegex = /[ ]{2,}/g;
  while ((match = doubleSpaceRegex.exec(text)) !== null) {
    issues.push({
      id: `FALLBACK_SPACES_${match.index}`,
      category: 'typography',
      offset: match.index,
      length: match[0].length,
      originalText: match[0],
      replacement: ' ',
      message: {
        en: 'Multiple consecutive spaces detected.',
        ar: 'تم رصد مسافات بيضاء متعددة متتالية.',
      },
      explanation: {
        en: 'Standard typography uses single spaces between words.',
        ar: 'المعايير الطباعية تعتمد مسافة مفردة بين الكلمات.',
      },
      howToAvoid: {
        en: 'Use a single space after words and punctuation.',
        ar: 'اكتفِ بمسافة واحدة فقط بعد الكلمات وعلامات الترقيم.',
      },
    });
  }

  for (const issue of [...issues].reverse()) {
    correctedText =
      correctedText.substring(0, issue.offset) +
      issue.replacement +
      correctedText.substring(issue.offset + issue.length);
  }

  return {
    correctedText,
    issues,
    engineUsed: `DEQQA Offline Heuristic Engine (${variant})`,
  };
}
