export type DiacritizeResult =
  | { ok: true; diacritizedText: string; engineUsed: string }
  | { ok: false; error: string };

const FAILURE: DiacritizeResult = {
  ok: false,
  error: 'تعذّر التشكيل: خدمة التشكيل الخارجية غير متاحة أو أعادت نتيجة غير صالحة. لم يتغيّر نصك.',
};

const HARAKAT = /[\u064B-\u0652\u0670]/g;
const harakatCount = (t: string) => (t.match(HARAKAT) || []).length;
const letters = (t: string) => (t.match(/\p{L}/gu) || []).join('');

// There is deliberately no local fallback: vowelling particles without context
// (مَن / مِن، إنْ / إنَّ) would invent diacritics.
export async function diacritizeArabicText(text: string): Promise<DiacritizeResult> {
  try {
    // HTTPS only: the user's text must never travel unencrypted.
    const url = `https://tahadz.com/mishkal/ajaxGet?text=${encodeURIComponent(text)}&action=TashkeelText`;
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return FAILURE;

    const data = await response.json();
    const result = typeof data?.result === 'string' ? data.result.trim() : '';

    // Reject output that added no diacritics or altered the letters.
    if (harakatCount(result) <= harakatCount(text) || letters(result) !== letters(text)) {
      return FAILURE;
    }
    return { ok: true, diacritizedText: result, engineUsed: 'Mishkal (tahadz.com)' };
  } catch {
    return FAILURE;
  }
}
