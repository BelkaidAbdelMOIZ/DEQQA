import type { LinguisticIssue, IssueCategory, Confidence } from './types';

interface RuleDefinition {
  id: string;
  category: IssueCategory;
  regex: RegExp;
  replace: (target: string, ...args: any[]) => string;
  /**
   * 'high'  : unambiguous from the surface form, applied automatically.
   * 'medium': the original may be correct in some context, suggested only.
   */
  confidence: (target: string, text: string) => Confidence;
  message: {
    ar: string;
    en: string;
  };
  explanation: {
    ar: string;
    en: string;
  };
  howToAvoid: {
    ar: string;
    en: string;
  };
}

// Whole-word matcher. A word character is any letter, combining mark, digit or "_",
// so Arabic punctuation (، ؛ ؟) ends a word. Lookarounds consume no separators.
function arWord(pattern: string): RegExp {
  return new RegExp(`(?<![\\p{L}\\p{M}\\p{N}_])(${pattern})(?![\\p{L}\\p{M}\\p{N}_])`, 'gu');
}

const ALWAYS = (): Confidence => 'high';
const SUGGEST = (): Confidence => 'medium';
const stripProclitic = (w: string) => w.replace(/^[وف]/, '');

// Stems where a hamza under the alif of "است" is certainly wrong
// (unlike إستبرق, إستونيا, إستاد ...).
const WASL_IST_STEMS = /إست(خد|خر|ثم|قب|عم|مر|طا|فا|قل|قر|ير|نتا|عدا)/;

// Bare forms that are also another valid word (معنيّ، أولي، دعويّ، المرضيّ ...)
const AMBIGUOUS_MAQSURA = /(اولي|المرضي|دعوي|فتاوي|فتوي|معني|ادني|اقصي|اعلي)$/;

const ARABIC_RULES: RuleDefinition[] = [
  // 1. Inshallah vs Insha'allah
  {
    id: 'AR_INSHALLAH',
    confidence: (m) => (/\s/.test(m) ? 'medium' : 'high'),
    category: 'grammar',
    regex: arWord('[وف]?إنشاء\\s*الله'),
    replace: (m) => {
      const prefix = m.startsWith('و') ? 'و' : m.startsWith('ف') ? 'ف' : '';
      return `${prefix}إن شاء الله`;
    },
    message: {
      ar: 'الصواب كتابة "إن شاء الله" مفصولة',
      en: 'Write "In sha\' Allah" as separate words',
    },
    explanation: {
      ar: '"إنشاء" تعني الخلق والإيجاد (كقوله تعالى: إِنَّا أَنشَأْنَاهُنَّ إِنشَاءً)، بينما قصد المشيئة يستوجب كتابة أداة الشرط "إن" منفصلة عن الفعل "شاء".',
      en: '"Insha" means creation or building, whereas expressing divine will requires separating the condition "In" from the verb "Sha\'a".',
    },
    howToAvoid: {
      ar: 'احرص على كتابتها ثلاث كلمات مستقلة: إن + شاء + الله عند قصد المشيئة.',
      en: 'Always write it as three words when meaning "God willing".',
    },
  },

  // 2. Hamzat Al-Wasl in Form X (ist-) with prefixes
  {
    id: 'AR_HAMZA_WASL_IST',
    confidence: (m) => (WASL_IST_STEMS.test(m) ? 'high' : 'medium'),
    category: 'spelling',
    regex: arWord('[وفلكب]?(?:ال)?إست[أ-ي]{3,}'),
    replace: (m) => m.replace('إست', 'است'),
    message: {
      ar: 'همزة وصل في مصدر أو ماضي الفعل السداسي',
      en: 'Connecting hamza (Hamzat Wasl) in form X verbs/nouns',
    },
    explanation: {
      ar: 'أفعال ومصادر وأوامر الأفعال الخماسية والسداسية (مثل: استخدام، استخراج، استثمار) همزتها همزة وصل دائماً وتُكتب ألفاً دون همزة.',
      en: 'Form X (ist-) verbs, imperatives, and verbal nouns in Arabic always carry Hamzat Wasl (written as bare Alif without a hamza mark).',
    },
    howToAvoid: {
      ar: 'ضع حرف الواو قبل الكلمة (واستخدام)؛ إذا نُطقت الألف دون همزة مقطوعة فهي همزة وصل.',
      en: 'Test by prepending "Wa-" (w-istikhdam); if smooth and continuous, it is Hamzat Wasl.',
    },
  },

  // 3. Hamzat Wasl in Form VIII (iftial) with prefixes
  {
    id: 'AR_HAMZA_WASL_EFTIAL',
    confidence: ALWAYS,
    category: 'spelling',
    regex: arWord('[وفلكب]?(?:ال)?إ(جتماع|قتصاد|نتصار|بتسام|تفاق|ختيار|هتمام|كتشاف|عتماد|نتقال)'),
    replace: (m) => m.replace(/إ(?=جتماع|قتصاد|نتصار|بتسام|تفاق|ختيار|هتمام|كتشاف|عتماد|نتقال)/, 'ا'),
    message: {
      ar: 'همزة وصل في مصدر الفعل الخماسي',
      en: 'Connecting Hamza in Form VIII verbal nouns',
    },
    explanation: {
      ar: 'مصادر الأفعال الخماسية على وزن "افتعال" و"انفعال" همزتها همزة وصل (اقتصاد، اجتماع، انتصار) ولا يُرسم تحتها همزة.',
      en: 'Form VIII verbal nouns (Iftial/Infial) take Hamzat Wasl and should not be written with a hamza below.',
    },
    howToAvoid: {
      ar: 'تذكر أن كل كلمة على وزن "افتعال" تُكتب بألف وصل مجردة من الهمزة.',
      en: 'Remember that nouns on the pattern "Iftial" use Alif Wasl without hamza.',
    },
  },

  // 4. Missing Hamzat Qat' in initial nouns with prefixes
  {
    id: 'AR_HAMZA_QAT_COMMON',
    confidence: (m) => (m.endsWith('اعلام') ? 'medium' : 'high'),
    category: 'spelling',
    regex: arWord('[وفلكب]?ال(انترنت|انجاز|ادارة|اعلام|ارقام|افضل|اكبر|اصغر|احسن|اهم)'),
    replace: (m) => {
      const map: Record<string, string> = {
        'انترنت': 'إنترنت',
        'انجاز': 'إنجاز',
        'ادارة': 'إدارة',
        'اعلام': 'إعلام',
        'ارقام': 'أرقام',
        'افضل': 'أفضل',
        'اكبر': 'أكبر',
        'اصغر': 'أصغر',
        'احسن': 'أحسن',
        'اهم': 'أهم',
      };
      for (const [key, val] of Object.entries(map)) {
        if (m.endsWith(key)) {
          return m.slice(0, -key.length) + val;
        }
      }
      return m;
    },
    message: {
      ar: 'همزة قطع ساقطة بعد أل التعريف',
      en: 'Missing Hamzat Qat\' after the definite article',
    },
    explanation: {
      ar: 'دخول "أل" التعريف على الاسم المبدوء بهمزة قطع لا يُسقط رسم الهمزة (مثل: إدارة -> الإدارة، إنترنت -> الإنترنت).',
      en: 'Adding the definite article "Al-" does not eliminate the Hamzat Qat\' inherent in the root noun.',
    },
    howToAvoid: {
      ar: 'جرد الكلمة من "أل" لترى أصلها؛ إن كانت بهمزة قطع حافظ عليها بعد إدخال "أل".',
      en: 'Strip "Al-" to verify the root; keep the hamza if the root has it.',
    },
  },

  // 5. Bare nouns needing Hamzat Qat'
  {
    id: 'AR_HAMZA_QAT_STANDALONE',
    confidence: (m) => (m.endsWith('اعمال') ? 'medium' : 'high'),
    category: 'spelling',
    regex: arWord('[وفلكب]?(اهمية|اكثر|اكبر|اصغر|احسن|افضل|انسان|ارقام|ايام|اسبوع|اشخاص|انواع|اعمال)'),
    replace: (m) => {
      const map: Record<string, string> = {
        'اهمية': 'أهمية',
        'اكثر': 'أكثر',
        'اكبر': 'أكبر',
        'اصغر': 'أصغر',
        'احسن': 'أحسن',
        'افضل': 'أفضل',
        'انسان': 'إنسان',
        'ارقام': 'أرقام',
        'ايام': 'أيام',
        'اسبوع': 'أسبوع',
        'اشخاص': 'أشخاص',
        'انواع': 'أنواع',
        'اعمال': 'أعمال',
      };
      for (const [key, val] of Object.entries(map)) {
        if (m.endsWith(key)) {
          return m.slice(0, -key.length) + val;
        }
      }
      return m;
    },
    message: {
      ar: 'إثبات همزة القطع في الأسماء والتفضيل',
      en: 'Missing Hamzat Qat\' in noun or superlative form',
    },
    explanation: {
      ar: 'جميع الأسماء في اللغة العربية همزتها همزة قطع (أفعل التفضيل، جموع التكسير، المصادر الرباعية) باستثناء الأسماء العشرة المعروفة.',
      en: 'All nouns in Arabic begin with Hamzat Qat\' (superlatives, broken plurals, form IV verbal nouns) except for the well-known ten archaic nouns.',
    },
    howToAvoid: {
      ar: 'تذكر أن صيغ التفضيل (أفعل) دائماً تبدأ بهمزة قطع فوق الألف.',
      en: 'Superlatives (Af\'al) consistently require Hamzat Qat\'.',
    },
  },

  // 6. Prepositions: Ali vs Ala, Ila, Fi
  {
    id: 'AR_PREPOSITIONS_SPELLING',
    confidence: (m) => (/^[وف](الي)$/.test(m) ? 'medium' : 'high'),
    category: 'spelling',
    regex: arWord('[وف]?(الي|حتي|فى)'),
    replace: (m) => {
      const prefix = m.startsWith('و') ? 'و' : m.startsWith('ف') ? 'ف' : '';
      const base = m.replace(/^[وف]/, '');
      if (base === 'الي') return `${prefix}إلى`;
      if (base === 'حتي') return `${prefix}حتى`;
      if (base === 'فى') return `${prefix}في`;
      return m;
    },
    message: {
      ar: 'تصويب رسم الحرف (إلى، حتى، في)',
      en: 'Correction of preposition spelling',
    },
    explanation: {
      ar: '"إلى" تُكتب بهمزة قطع مكسورة وألف مقصورة، و"حتى" بألف مقصورة، و"في" بياء منقوطة.',
      en: '"Ila" requires hamza below and Alif Maqsura; "Hatta" requires Alif Maqsura; "Fi" requires dotted Ya.',
    },
    howToAvoid: {
      ar: 'لا تخلط بين الياء المنقوطة والألف المقصورة في أواخر الحروف والأسماء.',
      en: 'Distinguish clearly between terminal dotted Ya (ي) and dotless Alif Maqsura (ى).',
    },
  },

  // 7. Alif Maqsura vs Ya in common verbs/nouns
  {
    id: 'AR_ALIF_MAQSURA_COMMON',
    confidence: (m) => (AMBIGUOUS_MAQSURA.test(m) ? 'medium' : 'high'),
    category: 'spelling',
    regex: arWord('[وفلكب]?(?:ال)?(اخري|اولي|المستشفي|المرضي|دعوي|فتاوي|فتوي|معني|مغزي|ادني|اقصي|اعلي)'),
    replace: (m) => {
      const map: Record<string, string> = {
        'اخري': 'أخرى',
        'اولي': 'أولى',
        'المستشفي': 'المستشفى',
        'المرضي': 'المرضى',
        'دعوي': 'دعوى',
        'فتاوي': 'فتاوى',
        'فتوي': 'فتوى',
        'معني': 'معنى',
        'مغزي': 'مغزى',
        'ادني': 'أدنى',
        'اقصي': 'أقصى',
        'اعلي': 'أعلى',
      };
      for (const [key, val] of Object.entries(map)) {
        if (m.endsWith(key)) {
          return m.slice(0, -key.length) + val;
        }
      }
      return m;
    },
    message: {
      ar: 'كتابة الألف المقصورة (ى) بدلاً من الياء المنقوطة (ي)',
      en: 'Use Alif Maqsura (ى) instead of dotted Ya (ي)',
    },
    explanation: {
      ar: 'تُكتب الألف اللينة المتطرفة في الأسماء الزائدة عن ثلاثة أحرف ألفاً مقصورة (ى) إذا لم تُسبق بياء.',
      en: 'Terminal Alif in words exceeding three letters is written as Alif Maqsura (ى) unless preceded by Ya.',
    },
    howToAvoid: {
      ar: 'إذا كان الصوت الأخير ألفاً مفتوحاً ما قبلها، فالرسم الصحيح هو الألف المقصورة.',
      en: 'When the terminal vowel is an open "aa" sound preceded by fatha, use Alif Maqsura.',
    },
  },

  // 8. Taa Marbuta vs Haa with prefixes
  {
    id: 'AR_TAA_MARBUTA',
    confidence: (m) => (/^[وفبك]?ال|^[وف]?لل/.test(m) ? 'high' : 'medium'),
    category: 'spelling',
    regex: arWord('[وفلكب]?(?:ال)?(مدرسه|جامعه|شركه|مكتبه|حديقه|طاوله|مدينه|قريه|حياه|لغه|ثقافه|دقه|معرفه|تقنيه|منظمه|حكومه|دراسه|هامه)'),
    replace: (m) => `${m.slice(0, -1)}ة`,
    message: {
      ar: 'إعجام التاء المربوطة (ـة) بنقطتين',
      en: 'Add two dots to Taa Marbuta (ـة)',
    },
    explanation: {
      ar: 'التاء المربوطة تنطق تاءً عند الوصل والإضافة (مثل: مدرسةُ الحيّ)، وتُنطق هاءً عند الوقف فقط، ولذا يجب وضع النقطتين للتفريق بينها وبين هاء الضمير.',
      en: 'Taa Marbuta sounds like "t" in construct state/flow, and "h" in pause. It must always be written with two dots to distinguish it from the masculine pronoun suffix Haa.',
    },
    howToAvoid: {
      ar: 'صِل الكلمة بما بعدها أو أضف تنويناً؛ إن نطقت "ت" فهي تاء مربوطة (ة).',
      en: 'Add a tanween or link to the next word; if a "t" sound appears, it is Taa Marbuta.',
    },
  },

  // 9. Incorrect Taa Marbuta on pronoun suffix (له, وجه, شبه)
  {
    id: 'AR_HAA_PRONOUN',
    confidence: (m) => (/(منة|علية|شبة|عنة)$/.test(m) ? 'medium' : 'high'),
    category: 'spelling',
    regex: arWord('[وفلكب]?(لة|منة|عنة|فية|علية|إلية|وجة|شبة|مياة|تجاة)'),
    replace: (m) => `${m.slice(0, -1)}ه`,
    message: {
      ar: 'إزالة النقطتين عن الهاء الأصلية أو هاء الضمير',
      en: 'Remove dots from original Haa or pronoun suffix',
    },
    explanation: {
      ar: 'هاء الضمير (له، منه، عليه) والهاء الأصلية (وجه، شبه، مياه) تُنطق هاءً في الوقف والوصل معاً، ولا يجوز تنقيطها كالتاء المربوطة.',
      en: 'The pronoun suffix and root Haa (wajh, shibh, miyah) are pronounced "h" both in pause and liaison, and must remain un-dotted.',
    },
    howToAvoid: {
      ar: 'صِل الكلمة بغيرها؛ إن بقيت تنطق هاءً خالصة فهي هاء دون نقطتين.',
      en: 'Connect to the next word; if the "h" sound remains, write it without dots.',
    },
  },

  // 10. Tanween Fath with Alif
  {
    id: 'AR_TANWEEN_FATH',
    confidence: (m) => (/^(شكرا|جدا|دائما|حقا|طبعا|فورا|غالبا|مجددا|مرحبا)$/.test(stripProclitic(m)) ? 'medium' : 'high'),
    category: 'spelling',
    regex: arWord('[وف]?(شكرا|شكرأ|شكرن|جدا|جدأ|جدن|ايضا|ايضأ|دائما|دائمأ|حقا|حقأ|طبعا|فورا|غالبا|مجددا|مرحبا)'),
    replace: (m) => {
      const prefix = m.startsWith('و') ? 'و' : m.startsWith('ف') ? 'ف' : '';
      const base = m.replace(/^[وف]/, '');
      const map: Record<string, string> = {
        'شكرا': 'شكراً',
        'شكرأ': 'شكراً',
        'شكرن': 'شكراً',
        'جدا': 'جداً',
        'جدأ': 'جداً',
        'جدن': 'جداً',
        'ايضا': 'أيضاً',
        'ايضأ': 'أيضاً',
        'دائما': 'دائماً',
        'دائمأ': 'دائماً',
        'حقا': 'حقاً',
        'طبعا': 'طبعاً',
        'فورا': 'فوراً',
        'غالبا': 'غالباً',
        'مجددا': 'مجدداً',
        'مرحبا': 'مرحباً',
      };
      return prefix + (map[base] || `${base.replace(/[أن]/g, 'ا').slice(0, -1)}اً`);
    },
    message: {
      ar: 'رسم تنوين النصب بشكل صحيح',
      en: 'Correct notation for accusative Tanween',
    },
    explanation: {
      ar: 'تنوين النصب يلحق آخر الاسم المنصوب وتُزاد بعده ألف التنوين، ولا يُكتب نوناً صريحة.',
      en: 'Tanween Fath appears at the end of accusative nouns with an orthographic Alif, and should never be spelled phonetically with a Nun.',
    },
    howToAvoid: {
      ar: 'احذر من كتابة التنوين نوناً (شكرن خطأ، والصواب شكراً).',
      en: 'Do not write Tanween as a literal letter Nun (n).',
    },
  },

  // 11. Tanween Fath on Hamza preceded by Alif
  {
    id: 'AR_HAMZA_NO_EXTRA_ALIF',
    confidence: ALWAYS,
    category: 'spelling',
    regex: arWord('[وف]?(مساءا|مساءاً|بناءا|بناءاً|رجاءا|رجاءاً|سماءا|سماءاً|هواءا|هواءاً)'),
    replace: (m) => {
      const root = m.replace(/ا?ً?$/, '').replace(/ا$/, '');
      return `${root}ً`;
    },
    message: {
      ar: 'لا تزاد ألف التنوين بعد همزة متطرفة مسبوقة بألف',
      en: 'Do not add trailing Alif after a Hamza preceded by Alif',
    },
    explanation: {
      ar: 'كراهة توالي ألفين في الخط العربي؛ فالهمزة المتطرفة إذا سبقتها ألف مدّ (مساء، بناء، رجاء) يوضع التنوين فوقها مباشرة دون زيادة ألف.',
      en: 'Arabic orthography avoids surrounding a hamza with two Alifs; write the Tanween directly over the hamza (مساءً, not مساءاً).',
    },
    howToAvoid: {
      ar: 'إذا رأيت ألفاً قبل الهمزة، فلا تضع بعدها ألفاً أخرى عند التنوين.',
      en: 'If Alif precedes the final Hamza, place Tanween on the Hamza without trailing Alif.',
    },
  },

  // 12. Omission of Nun in Jussive / Subjunctive (الأفعال الخمسة)
  {
    id: 'AR_FIVE_VERBS_JUSSIVE',
    confidence: (m, text) => (m.startsWith('لم') && text.includes('؟') ? 'medium' : 'high'),
    category: 'grammar',
    regex: arWord('(?:لم|لن|كي)\\s+(?:يفعلون|يذهبون|يكتبون|يعلمون|يعملون|يقولون|يريدون|يستطيعون)'),
    replace: (m) => {
      const parts = m.trim().split(/\s+/);
      const tool = parts[0];
      const verb = parts[1];
      const correctedVerb = verb.replace(/ون$/, 'وا');
      return `${tool} ${correctedVerb}`;
    },
    message: {
      ar: 'حذف النون من الأفعال الخمسة عند الجزم أو النصب',
      en: 'Omission of Nun in the Five Verbs when jussive or subjunctive',
    },
    explanation: {
      ar: 'الأفعال الخمسة تُرفع بثبوت النون، وتُنصب وتُجزم بحذف النون مع إضافة ألف التفريق بعد واو الجماعة.',
      en: 'The Five Verbs in Arabic drop the final Nun when preceded by jussive (لم) or subjunctive (لن / كي) particles, adding Alif al-Tafreeq.',
    },
    howToAvoid: {
      ar: 'بعد أدوات الجزم والنصب، حوّل "ـون" في الأفعال إلى "ـوا".',
      en: 'Convert "-oona" to "-oo" (وا) after particles of negation or subjunctive.',
    },
  },

  // 13. Demonstratives (هاذا -> هذا)
  {
    id: 'AR_DEMONSTRATIVE_SPELLING',
    confidence: ALWAYS,
    category: 'spelling',
    regex: arWord('[وف]?(هاذا|هاذه|هاؤلاء|لاكن)'),
    replace: (m) => {
      const prefix = m.startsWith('و') ? 'و' : m.startsWith('ف') ? 'ف' : '';
      const base = m.replace(/^[وف]/, '');
      const map: Record<string, string> = {
        'هاذا': 'هذا',
        'هاذه': 'هذه',
        'هاؤلاء': 'هؤلاء',
        'لاكن': 'لكن',
      };
      return prefix + (map[base] || base);
    },
    message: {
      ar: 'حذف الألف نطقاً لا خطاً في أسماء الإشارة وحرف الاستدراك',
      en: 'Omission of medial Alif in demonstratives and "Lakin"',
    },
    explanation: {
      ar: 'تحذف الألف خطاً في أسماء الإشارة (هذا، هذه، هؤلاء) وفي حرف الاستدراك (لكن) مع بقائها في النطق.',
      en: 'In words like "Hadha", "Hadhihi", "Ha\'ula\'i", and "Lakin", the long "a" vowel is sounded phonetically but never written as an Alif in standard orthography.',
    },
    howToAvoid: {
      ar: 'اكتب "هذا" و"لكن" دون ألف مد بعد الهاء أو اللام.',
      en: 'Write "هذا" and "لكن" without medial Alif.',
    },
  },

  // 14. Mabruk vs Mubarak
  {
    id: 'AR_MABRUK_MUBARAK',
    confidence: SUGGEST,
    category: 'style',
    regex: arWord('(?:ألف\\s+|الف\\s+)?مبروك'),
    replace: () => 'مبارك',
    message: {
      ar: 'تفضيل "مبارك" على "مبروك" في التهنئة',
      en: 'Prefer "Mubarak" over "Mabruk" for congratulations',
    },
    explanation: {
      ar: '"مبارك" اسم مفعول من بارك يُبارك فهو مُبارَك (من البركة والدعاء بها)، أما "مبروك" فهو اسم مفعول من بَرَكَ البعير أي أناخ.',
      en: '"Mubarak" derives from "Baraka" (blessing), whereas "Mabruk" linguistically derives from "Baraka al-ba\'eer" (the camel knelt). "Mubarak" is the accurate Arabic term for congratulations.',
    },
    howToAvoid: {
      ar: 'استعمل "مبارك لك" أو "أبارك لك" بدلاً من "مبروك".',
      en: 'Use "Mubarak lak" for formal and elegant Arabic phrasing.',
    },
  },

  // 15. Clunky Verbal Noun "قام بـ"
  {
    id: 'AR_CLUNKY_QAMA_BI',
    confidence: SUGGEST,
    category: 'clunky_phrase',
    regex: arWord('[وف]?(?:قام|قامت)\\s+(?:ال[أ-ي]+|بـ?إجراء|بـ?عمل|بـ?دراسة|بـ?تنفيذ|بـ?كتابة|بـ?إعداد)'),
    replace: (m) => {
      const prefix = m.startsWith('و') ? 'و' : m.startsWith('ف') ? 'ف' : '';
      const clean = m.replace(/^[وف]/, '').trim();
      const map: Record<string, string> = {
        'قام بإجراء': 'أجرى',
        'قامت بإجراء': 'أجرت',
        'قام بعمل': 'عمل',
        'قامت بعمل': 'عملت',
        'قام بدراسة': 'درس',
        'قامت بدراسة': 'درست',
        'قام بتنفيذ': 'نفّذ',
        'قامت بتنفيذ': 'نفّذت',
        'قام بكتابة': 'كتب',
        'قامت بكتابة': 'كتبت',
        'قام بإعداد': 'أعدّ',
        'قامت بإعداد': 'أعدّت',
      };
      return prefix + (map[clean] || clean);
    },
    message: {
      ar: 'ركاكة أسلوبية: استعض بالفعل المباشر عن التركيب (قام بـ)',
      en: 'Stylistic improvement: use direct verb instead of "Qama bi-"',
    },
    explanation: {
      ar: 'استعمال "قام بـ + المصدر" تركيب مترجم من اللغات الأجنبية يُضعف بلاغة الجملة العربية، والأفصح صياغة الفعل مباشرة (كتب بدلاً من قام بكتابة).',
      en: 'The construct "qama bi- + verbal noun" is a calque from European languages. Classical and modern standard Arabic favors the direct, vibrant action verb (e.g. "kataba" instead of "qama bi-kitabati").',
    },
    howToAvoid: {
      ar: 'صُغ الفعل الماضي أو المضارع مباشرة دون الاستعانة بـ "قام بـ".',
      en: 'Directly conjugate the root verb instead of auxiliary calques.',
    },
  },

  // 16. Definite article on "Ghayr" (الغير مفهوم -> غير المفهوم)
  {
    id: 'AR_GHAYR_ARTICLE',
    confidence: SUGGEST,
    category: 'grammar',
    regex: arWord('[وف]?الغير\\s+([أ-ي]+)'),
    replace: (m) => {
      const prefix = m.startsWith('و') ? 'و' : m.startsWith('ف') ? 'ف' : '';
      const parts = m.replace(/^[وف]/, '').trim().split(/\s+/);
      const noun = parts[1];
      return `${prefix}غير ${noun.startsWith('ال') ? noun : 'ال' + noun}`;
    },
    message: {
      ar: 'أل التعريف تدخل على المضاف إليه بعد "غير" وليس على "غير" نفسها',
      en: 'Definite article attaches to the following noun, not "Ghayr"',
    },
    explanation: {
      ar: '"غير" كلمة ملازمة للإضافة تكتسب التعريف من المضاف إليه، ولا تدخل "أل" التعريف على كلمة "غير" مطلقاً في الفصيح.',
      en: '"Ghayr" is an inherently annexing word; the definite article "Al-" belongs on the annexed noun (e.g. "Ghayr al-maqbool", never "Al-ghayr maqbool").',
    },
    howToAvoid: {
      ar: 'عرّف الكلمة التي تلي "غير" ودَع كلمة "غير" مجردة من الألف واللام.',
      en: 'Keep "Ghayr" bare and prefix "Al-" to the modifying adjective/noun.',
    },
  },

  // 17. Arabic Punctuation: commas, question marks, semicolons
  {
    id: 'AR_PUNCTUATION_SYMBOLS',
    confidence: ALWAYS,
    category: 'punctuation',
    // only after Arabic text, so English quotations keep their own punctuation
    regex: /(?<=\p{Script=Arabic}[\p{M}\s"»)\]]*)[,?;](?=[\s\u0600-\u06FF]|$)/gu,
    replace: (match) => {
      if (match === ',') return '،';
      if (match === '?') return '؟';
      if (match === ';') return '؛';
      return match;
    },
    message: {
      ar: 'استخدام علامات الترقيم العربية الملائمة',
      en: 'Use proper Arabic punctuation marks',
    },
    explanation: {
      ar: 'في النص العربي، تُستخدم الفاصلة المعقوفة (،) بدلاً من اللاتينية (,)، وعلامة الاستفهام المعكوسة (؟) بدلاً من (?)، والفاصلة المنقوطة (؛).',
      en: 'Standard Arabic requires the Arabic comma (،), Arabic question mark (؟), and Arabic semicolon (؛) aligned with RTL directionality.',
    },
    howToAvoid: {
      ar: 'استخدم مفاتيح الترقيم العربية على لوحة المفاتيح (Shift + ن للفاصلة، Shift + ظ للاستفهام).',
      en: 'Use Arabic keyboard shortcuts for punctuation in RTL contexts.',
    },
  },

  // 18. Spacing before punctuation
  {
    id: 'AR_SPACE_BEFORE_PUNCTUATION',
    confidence: ALWAYS,
    category: 'typography',
    // No capture group: the whole match (space + mark) is replaced.
    // ":" is excluded (times, ratios) and line breaks are never removed.
    regex: /(?<=[\p{L}\p{M}\p{N}»")\]])[ \t]+[،؛؟.!,;?](?=\s|$)/gu,
    replace: (m: string) => {
      const mark = m.trim();
      return ({ ',': '،', ';': '؛', '?': '؟' } as Record<string, string>)[mark] ?? mark;
    },
    message: {
      ar: 'حذف المسافة الزائدة قبل علامة الترقيم',
      en: 'Remove unnecessary whitespace before punctuation',
    },
    explanation: {
      ar: 'علامة الترقيم تلصق بالكلمة التي قبلها مباشرة دون فاصل مسافة، وتتبعها مسافة واحدة تفصلها عما بعدها.',
      en: 'Punctuation marks must cling directly to the preceding word without spaces, followed by a single space before the next word.',
    },
    howToAvoid: {
      ar: 'لا تضغط على مسطرة المسافات قبل كتابة النقطة أو الفاصلة أو علامة الاستفهام.',
      en: 'Do not hit spacebar before placing a punctuation mark.',
    },
  },
];

export function checkArabicText(text: string): { correctedText: string; issues: LinguisticIssue[] } {
  if (!text || text.trim() === '') {
    return { correctedText: text, issues: [] };
  }

  let corrected = text;
  const issues: LinguisticIssue[] = [];

  for (const rule of ARABIC_RULES) {
    rule.regex.lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = rule.regex.exec(text)) !== null) {
      const targetSnippet = match[1] !== undefined ? match[1] : match[0];
      const offset = match.index + (match[0].length - targetSnippet.length);
      const replacementSnippet = rule.replace(targetSnippet, ...(match.slice(1)));

      if (targetSnippet !== replacementSnippet) {
        issues.push({
          id: `${rule.id}_${offset}`,
          category: rule.category,
          offset,
          length: targetSnippet.length,
          originalText: targetSnippet,
          replacement: replacementSnippet,
          message: rule.message,
          explanation: rule.explanation,
          confidence: rule.confidence(targetSnippet, text),
          ruleId: rule.id,
          ruleCategory: rule.category,
          howToAvoid: rule.howToAvoid,
        });
      }
    }
  }

  // Keep non-overlapping issues only (the longer span wins), otherwise
  // applying one edit would shift or corrupt another.
  issues.sort((a, b) => a.offset - b.offset || b.length - a.length);
  const accepted: LinguisticIssue[] = [];
  let end = 0;
  for (const issue of issues) {
    if (issue.offset >= end) {
      accepted.push(issue);
      end = issue.offset + issue.length;
    }
  }

  // Apply high-confidence edits only, from right to left
  for (let i = accepted.length - 1; i >= 0; i--) {
    const issue = accepted[i];
    if (issue.confidence !== 'high') continue;
    corrected =
      corrected.substring(0, issue.offset) +
      issue.replacement +
      corrected.substring(issue.offset + issue.length);
  }

  return {
    correctedText: corrected,
    issues: accepted,
  };
}

export function isArabicText(text: string): boolean {
  if (!text) return false;
  const arabicRegex = /[\u0600-\u06FF\u0750-\u077F]/;
  const latinRegex = /[a-zA-Z]/;

  const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const latinChars = (text.match(/[a-zA-Z]/g) || []).length;

  if (arabicChars > 0 && arabicChars >= latinChars) {
    return true;
  }
  return arabicRegex.test(text) && !latinRegex.test(text);
}
