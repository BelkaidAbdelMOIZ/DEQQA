import { TextStatistics } from './types';

export function calculateTextStatistics(text: string): TextStatistics {
  if (!text || text.trim() === '') {
    return {
      charactersWithSpaces: 0,
      charactersWithoutSpaces: 0,
      words: 0,
      sentences: 0,
      paragraphs: 0,
      estimatedReadingTimeSeconds: 0,
      readabilityScore: 100,
      lexicalDiversity: 0,
    };
  }

  const charactersWithSpaces = text.length;
  const charactersWithoutSpaces = text.replace(/\s/g, '').length;

  // Words breakdown (supports both Arabic and Latin characters)
  const wordsArray = text
    .trim()
    .split(/[\s\n\r\t.,!?;:،؟؛—_()\[\]{}'"]+/)
    .filter((w) => w.length > 0);

  const words = wordsArray.length;

  // Sentences breakdown (supporting Arabic and Latin sentence terminators)
  const sentencesArray = text
    .split(/[.!?؟\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const sentences = Math.max(1, sentencesArray.length);

  // Paragraphs
  const paragraphsArray = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const paragraphs = Math.max(1, paragraphsArray.length);

  // Estimated reading speed: ~180-200 words per minute
  const estimatedReadingTimeSeconds = Math.max(1, Math.round((words / 190) * 60));

  // Lexical diversity (Type-Token Ratio)
  const uniqueWords = new Set(wordsArray.map((w) => w.toLowerCase()));
  const lexicalDiversity = words > 0 ? parseFloat((uniqueWords.size / words).toFixed(2)) : 0;

  // Readability formula adapted for bilingual text (Flesch-like estimation based on average sentence length and word length)
  const avgSentenceLength = words / sentences;
  const avgWordLength = words > 0 ? charactersWithoutSpaces / words : 0;

  let readabilityScore = 100 - avgSentenceLength * 1.015 - avgWordLength * 8.46;
  readabilityScore = Math.max(10, Math.min(100, Math.round(readabilityScore)));

  return {
    charactersWithSpaces,
    charactersWithoutSpaces,
    words,
    sentences,
    paragraphs,
    estimatedReadingTimeSeconds,
    readabilityScore,
    lexicalDiversity,
  };
}
