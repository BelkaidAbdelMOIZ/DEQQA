import { NextRequest, NextResponse } from 'next/server';
import { checkArabicText, isArabicText } from '@/lib/arabicEngine';
import { checkEnglishWithLanguageTool } from '@/lib/englishEngine';
import { calculateTextStatistics } from '@/lib/textStatistics';
import { EnglishVariant, Language } from '@/lib/types';

export async function POST(req: NextRequest) {
  const startTime = Date.now();

  try {
    const body = await req.json();
    const { text, language, englishVariant = 'en-US' } = body;

    if (!text || typeof text !== 'string' || text.trim() === '') {
      return NextResponse.json(
        { error: 'Text is required and cannot be empty.' },
        { status: 400 }
      );
    }

    if (text.length > 25000) {
      return NextResponse.json(
        { error: 'Text exceeds maximum allowable length of 25,000 characters.' },
        { status: 413 }
      );
    }

    // Determine language (explicit or auto-detect)
    let targetLang: Language = language === 'ar' || language === 'en' ? language : 'en';
    if (!language || language === 'auto') {
      targetLang = isArabicText(text) ? 'ar' : 'en';
    }

    let correctedText = text;
    let issues = [];
    let engineUsed = '';

    if (targetLang === 'ar') {
      const arResult = checkArabicText(text);
      correctedText = arResult.correctedText;
      issues = arResult.issues;
      engineUsed = 'DEQQA Arabic Orthographic & Syntactic Engine';
    } else {
      const enResult = await checkEnglishWithLanguageTool(
        text,
        englishVariant as EnglishVariant
      );
      correctedText = enResult.correctedText;
      issues = enResult.issues;
      engineUsed = enResult.engineUsed;
    }

    const statistics = calculateTextStatistics(text);
    const processingTimeMs = Date.now() - startTime;

    return NextResponse.json({
      originalText: text,
      processedText: correctedText,
      detectedLanguage: targetLang,
      issues,
      engineUsed,
      processingTimeMs,
      statistics,
    });
  } catch (error: any) {
    console.error('API Check Error:', error);
    return NextResponse.json(
      {
        error: 'An internal error occurred during linguistic processing.',
        details: error?.message || 'Unknown error',
      },
      { status: 500 }
    );
  }
}
