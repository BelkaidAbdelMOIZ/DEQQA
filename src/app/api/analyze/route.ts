import { NextRequest, NextResponse } from 'next/server';
import { calculateTextStatistics } from '@/lib/textStatistics';
import { isArabicText, checkArabicText } from '@/lib/arabicEngine';
import { checkEnglishWithLanguageTool } from '@/lib/englishEngine';

export async function POST(req: NextRequest) {
  const startTime = Date.now();

  try {
    const body = await req.json();
    const { text, language = 'auto' } = body;

    if (!text || typeof text !== 'string' || text.trim() === '') {
      return NextResponse.json(
        { error: 'Text is required for analysis.' },
        { status: 400 }
      );
    }

    const detectedLanguage =
      language === 'ar' || language === 'en'
        ? language
        : isArabicText(text)
        ? 'ar'
        : 'en';

    const statistics = calculateTextStatistics(text);

    let issues = [];
    if (detectedLanguage === 'ar') {
      const ar = checkArabicText(text);
      issues = ar.issues;
    } else {
      const en = await checkEnglishWithLanguageTool(text, 'en-US');
      issues = en.issues;
    }

    const processingTimeMs = Date.now() - startTime;

    return NextResponse.json({
      text,
      detectedLanguage,
      statistics,
      issuesCount: issues.length,
      issuesBreakdown: {
        spelling: issues.filter((i) => i.category === 'spelling').length,
        grammar: issues.filter((i) => i.category === 'grammar').length,
        punctuation: issues.filter((i) => i.category === 'punctuation').length,
        style: issues.filter((i) => i.category === 'style' || i.category === 'clunky_phrase').length,
        typography: issues.filter((i) => i.category === 'typography').length,
      },
      processingTimeMs,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: 'Failed to analyze text.', details: err?.message },
      { status: 500 }
    );
  }
}
