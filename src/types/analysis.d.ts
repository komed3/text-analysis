export interface Metric {
  readonly count: number;
  readonly total: number;
  readonly average: number;
  readonly median: number;
  readonly min: number;
  readonly max: number;
}

export interface ITextMetrics {
  readonly codeUnits: number;
  readonly characters: number;
  readonly letters: number;
  readonly numbers: number;
  readonly whitespace: number;
  readonly punctuation: number;
  readonly symbols: number;
  readonly emoji: number;
  readonly lineBreaks: number;
  readonly words: Metric;
  readonly sentences: Metric;
  readonly paragraphs: Metric;
  readonly shortestWord: string;
  readonly longestWord: string;
  readonly wordLengthDistribution: Readonly< Record< number, number > >;
}

export interface ISyllablesMetrics {}
