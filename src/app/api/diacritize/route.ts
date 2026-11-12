import { NextRequest, NextResponse } from 'next/server';
import { diacritizeArabicText } from '@/lib/mishkalEngine';
import { calculateTextStatistics } from '@/lib/textStatistics';

export async function POST(req: NextRequest) {
  const startTime = Date.now();

  try {
    const body = await req.json();
    const { text } = body;

    if (!text || typeof text !== 'string' || text.trim() === '') {
      return NextResponse.json(
        { error: 'Arabic text is required for diacritization.' },
        { status: 400 }
      );
    }

    if (text.length > 10000) {
      return NextResponse.json(
        { error: 'Text exceeds maximum allowable limit of 10,000 characters for diacritization.' },
        { status: 413 }
      );
    }

    const { diacritizedText, engineUsed, error } = await diacritizeArabicText(text);
    const statistics = calculateTextStatistics(text);
    const processingTimeMs = Date.now() - startTime;

    return NextResponse.json({
      originalText: text,
      processedText: diacritizedText,
      detectedLanguage: 'ar',
      issues: [],
      engineUsed,
      warning: error,
      processingTimeMs,
      statistics,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: 'Failed to complete diacritization.', details: err?.message },
      { status: 500 }
    );
  }
}
