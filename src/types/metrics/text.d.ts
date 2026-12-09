export interface TextLengthStats {
  readonly average: number;
  readonly min: number;
  readonly max: number;
}

export interface TextMetricsResult {
  readonly codeUnits: number;
  readonly characters: number;
  readonly letters: number;
  readonly numbers: number;
  readonly whitespace: number;
  readonly punctuation: number;
  readonly symbols: number;
  readonly emoji: number;
  readonly lineBreaks: number;

  readonly words: number;
  readonly sentences: number;
  readonly paragraphs: number;

  readonly averageWordLength: number;
  readonly shortestWordLength: number;
  readonly longestWordLength: number;
  readonly shortestWord: string;
  readonly longestWord: string;
  readonly wordLengthDistribution: Readonly< Record< number, number > >;

  readonly averageSentenceLength: number;
  readonly shortestSentenceLength: number;
  readonly longestSentenceLength: number;

  readonly averageParagraphLength: number;
  readonly shortestParagraphLength: number;
  readonly longestParagraphLength: number;
}
