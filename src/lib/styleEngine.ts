import { isArabicText } from './arabicEngine';

export interface StyleImprovement {
  originalPhrase: string;
  improvedPhrase: string;
  reason: {
    ar: string;
    en: string;
  };
}

const ARABIC_STYLE_TRANSFORMS: StyleImprovement[] = [
  {
    originalPhrase: 'قام بإجراء دراسة',
    improvedPhrase: 'أجرى دراسة',
    reason: {
      ar: 'استبدال التركيب المترجم الضعيف بالفعل المباشر الفصيح.',
      en: 'Replacing weak calqued compound with a concise, direct active verb.',
    },
  },
  {
    originalPhrase: 'من الجدير بالذكر أن',
    improvedPhrase: 'يُذكر أن',
    reason: {
      ar: 'إيجاز وبلاغة وحذف الحشو غير الضروري.',
      en: 'Conciseness and removal of superfluous filler words.',
    },
  },
  {
    originalPhrase: 'نظراً لحقيقة أن',
    improvedPhrase: 'لأن / بما أن',
    reason: {
      ar: 'حذف التراكيب المترجمة ركيكة الصياغة.',
      en: 'Simplifying convoluted causal phrasing into direct causal particle.',
    },
  },
  {
    originalPhrase: 'في الآونة الأخيرة',
    improvedPhrase: 'مؤخراً',
    reason: {
      ar: 'تقليل الحشو الزائد في التعبير عن الزمن.',
      en: 'Streamlining time-expression redundancy.',
    },
  },
  {
    originalPhrase: 'قام بعقد اجتماع',
    improvedPhrase: 'عقد اجتماعاً',
    reason: {
      ar: 'الفعل المباشر أكثر قوة وتأثيراً.',
      en: 'Direct verb conveys clarity and authority.',
    },
  },
  {
    originalPhrase: 'على الرغم من حقيقة أن',
    improvedPhrase: 'رغم أن',
    reason: {
      ar: 'التخلص من الإطناب والزوائد اللفظية.',
      en: 'Eliminating verbose circumlocution.',
    },
  },
];

const ENGLISH_STYLE_TRANSFORMS: StyleImprovement[] = [
  {
    originalPhrase: 'in order to',
    improvedPhrase: 'to',
    reason: {
      ar: 'استبدال العبارة الطويلة بكلمة واحدة موجزة.',
      en: 'Concise replacement; "to" serves the same purpose without filler.',
    },
  },
  {
    originalPhrase: 'due to the fact that',
    improvedPhrase: 'because',
    reason: {
      ar: 'استخدام أداة التعليل المباشرة بدلاً من التركيب المطول.',
      en: 'Direct causal connector improves readability.',
    },
  },
  {
    originalPhrase: 'at this point in time',
    improvedPhrase: 'now',
    reason: {
      ar: 'التعبير عن الحاضر بكلمة واحدة مباشرة.',
      en: 'Streamlining temporal filler into "now".',
    },
  },
  {
    originalPhrase: 'has the ability to',
    improvedPhrase: 'can',
    reason: {
      ar: 'استبدال التركيب الفعلي بـ can لتعزيز النشاط في الجملة.',
      en: 'Direct modal verb "can" strengthens sentence dynamism.',
    },
  },
  {
    originalPhrase: 'for the purpose of',
    improvedPhrase: 'for',
    reason: {
      ar: 'إيجاز ووضوح.',
      en: 'Conciseness and clarity.',
    },
  },
  {
    originalPhrase: 'is able to',
    improvedPhrase: 'can',
    reason: {
      ar: 'استخدام الفعل المساعد المباشر.',
      en: 'Direct modal verb increases flow.',
    },
  },
];

export async function improveWritingStyle(
  text: string,
  userApiKey?: string
): Promise<{
  improvedText: string;
  appliedImprovements: StyleImprovement[];
  engineUsed: string;
  hasGenerativeAi: boolean;
}> {
  if (!text || text.trim() === '') {
    return {
      improvedText: text,
      appliedImprovements: [],
      engineUsed: 'DEQQA Precision Style Engine',
      hasGenerativeAi: false,
    };
  }

  // Check if Gemini or OpenAI API key is supplied via env or settings
  const apiKey = userApiKey || process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;

  if (apiKey) {
    try {
      // Connect to Google Gemini or OpenAI if configured
      if (process.env.GEMINI_API_KEY || userApiKey?.startsWith('AIza')) {
        const geminiRes = await callGeminiApi(text, apiKey);
        if (geminiRes) {
          return {
            improvedText: geminiRes,
            appliedImprovements: [],
            engineUsed: 'Google Gemini Pro / Flash AI Engine',
            hasGenerativeAi: true,
          };
        }
      }
    } catch (e) {
      console.warn('AI call failed, falling back to rule-based engine', (e as Error)?.name);
    }
  }

  // Pure rule-based style improvement (100% reliable, $0 budget)
  const isAr = isArabicText(text);
  const transforms = isAr ? ARABIC_STYLE_TRANSFORMS : ENGLISH_STYLE_TRANSFORMS;

  let improved = text;
  const applied: StyleImprovement[] = [];

  for (const item of transforms) {
    const regex = new RegExp(item.originalPhrase, 'gi');
    if (regex.test(improved)) {
      improved = improved.replace(regex, item.improvedPhrase);
      applied.push(item);
    }
  }

  return {
    improvedText: improved,
    appliedImprovements: applied,
    engineUsed: 'DEQQA Rule-Based Clarity & Conciseness Engine',
    hasGenerativeAi: false,
  };
}

async function callGeminiApi(promptText: string, key: string): Promise<string | null> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: `You are DEQQA, a professional bilingual Arabic-English writing editor. Improve the following text for clarity, conciseness, and elegance while strictly preserving the original meaning, voice, and language. Do not add conversational fluff or meta-explanations. Return ONLY the improved text:\n\n${promptText}`,
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) return null;
  const data = await response.json();
  const textOutput = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return textOutput ? textOutput.trim() : null;
}
