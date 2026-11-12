export async function diacritizeArabicText(
  text: string
): Promise<{ diacritizedText: string; engineUsed: string; error?: string }> {
  if (!text || text.trim() === '') {
    return { diacritizedText: '', engineUsed: 'Mishkal Engine' };
  }

  try {
    const encodedText = encodeURIComponent(text);
    const url = `http://tahadz.com/mishkal/ajaxGet?text=${encodedText}&action=TashkeelText`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Mishkal service responded with status ${response.status}`);
    }

    const data = await response.json();
    if (data && typeof data.result === 'string') {
      return {
        diacritizedText: data.result.trim(),
        engineUsed: 'Mishkal Arabic Vocalization Engine',
      };
    }

    throw new Error('Invalid format received from Tashkeel server');
  } catch (err: any) {
    // Graceful fallback: basic syntactic diacritics for common particles
    const fallback = applyBasicSyntacticDiacritics(text);
    return {
      diacritizedText: fallback,
      engineUsed: 'DEQQA Syntactic Particles Engine (Fallback)',
      error: 'الخادم السحابي للتشكيل غير متاح حالياً؛ تم تطبيق التشكيل النحوي الأساسي.',
    };
  }
}

function applyBasicSyntacticDiacritics(text: string): string {
  // Adds standard vocalization to prepositions and essential particles
  return text
    .replace(/\bفي\b/g, 'فِي')
    .replace(/\bمن\b/g, 'مِنْ')
    .replace(/\bعن\b/g, 'عَنْ')
    .replace(/\bإلى\b/g, 'إِلَى')
    .replace(/\bعلى\b/g, 'عَلَى')
    .replace(/\bأن\b/g, 'أَنْ')
    .replace(/\bإن\b/g, 'إِنَّ')
    .replace(/\bلا\b/g, 'لَا')
    .replace(/\bما\b/g, 'مَا')
    .replace(/\bلم\b/g, 'لَمْ')
    .replace(/\bلن\b/g, 'لَنْ')
    .replace(/\bثم\b/g, 'ثُمَّ')
    .replace(/\bحتى\b/g, 'حَتَّى')
    .replace(/\bأو\b/g, 'أَوْ');
}
