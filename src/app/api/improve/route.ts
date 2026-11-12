import { NextRequest, NextResponse } from 'next/server';
import { improveWritingStyle } from '@/lib/styleEngine';
import { isArabicText } from '@/lib/arabicEngine';
import { calculateTextStatistics } from '@/lib/textStatistics';

export async function POST(req: NextRequest) {
  const startTime = Date.now();

  try {
    const body = await req.json();
    const { text, userApiKey } = body;

    if (!text || typeof text !== 'string' || text.trim() === '') {
      return NextResponse.json(
        { error: 'Text is required for style improvement.' },
        { status: 400 }
      );
    }

    const { improvedText, appliedImprovements, engineUsed, hasGenerativeAi } =
      await improveWritingStyle(text, userApiKey);

    const detectedLanguage = isArabicText(text) ? 'ar' : 'en';
    const statistics = calculateTextStatistics(improvedText);
    const processingTimeMs = Date.now() - startTime;

    return NextResponse.json({
      originalText: text,
      processedText: improvedText,
      appliedImprovements,
      detectedLanguage,
      engineUsed,
      hasGenerativeAi,
      processingTimeMs,
      statistics,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: 'Failed to complete style refinement.', details: err?.message },
      { status: 500 }
    );
  }
}
