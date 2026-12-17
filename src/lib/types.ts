export type Language = 'ar' | 'en';
export type EnglishVariant = 'en-US' | 'en-GB';

export type IssueCategory =
  | 'spelling'
  | 'grammar'
  | 'punctuation'
  | 'style'
  | 'typography'
  | 'diacritics'
  | 'clunky_phrase';

export type Confidence = 'high' | 'medium';

export interface LinguisticIssue {
  /** 'medium' issues are suggestions and are not applied. Absent = applied. */
  confidence?: Confidence;
  id: string;
  category: IssueCategory;
  offset: number;
  length: number;
  originalText: string;
  replacement: string;
  message: {
    ar: string;
    en: string;
  };
  explanation?: {
    ar: string;
    en: string;
  };
  ruleId?: string;
  ruleCategory?: string;
  howToAvoid?: {
    ar: string;
    en: string;
  };
}

export interface ProcessingResult {
  originalText: string;
  processedText: string;
  detectedLanguage: Language;
  issues: LinguisticIssue[];
  engineUsed: string;
  processingTimeMs: number;
  statistics: TextStatistics;
}

export interface TextStatistics {
  charactersWithSpaces: number;
  charactersWithoutSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  estimatedReadingTimeSeconds: number;
  readabilityScore: number; // 0 - 100
  lexicalDiversity: number; // unique words / total words ratio 0 - 1
}

export type EditorAction =
  | 'correct'
  | 'improve'
  | 'rewrite'
  | 'diacritize'
  | 'analyze';
