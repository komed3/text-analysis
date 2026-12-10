export interface Metric {
  readonly count: number;
  readonly total: number;
  readonly average: number;
  readonly median: number;
  readonly min: number;
  readonly max: number;
}

export type Distribution = Readonly< Record< number, number > >;
export type Frequency = Readonly< Record< string, number > >;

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
  readonly uppercase: number;
  readonly uppercaseRatio: number;
  readonly hasNumbers: boolean;

  wordLengthDistribution () : Distribution;
  sentenceLengthDistribution () : Distribution;
  paragraphLengthDistribution () : Distribution;

  wordFrequency () : Frequency;

  uniqueWords () : readonly string[];
  hapaxLegomena () : readonly string[];

  shortWords ( max?: number ) : readonly string[];
  longWords ( min?: number ) : readonly string[];
  shortWordRatio ( max?: number ) : number;
  longWordRatio ( min?: number ) : number;

  honoresR () : number;
}

export interface ISyllablesMetrics extends Metric {
  readonly words: Metric;

  readonly shortestSyllable: string;
  readonly longestSyllable: string;

  syllableLengthDistribution () : Distribution;
  syllablesPerWordDistribution () : Distribution;

  monosyllabicWords () : number;
  polysyllabicWords ( min?: number ) : number;
}

export interface ReadingDurationOptions {
  wordsPerMinute?: number;
  sentencePause?: number;
  paragraphPause?: number;
}
