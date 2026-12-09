import type { ParseResult } from '../types/parser';
import type { TextLengthStats, TextMetricsResult } from '../types/metrics/text';


const lineBreak = /\r\n|[\n\r\u2028\u2029]/gu;


export class TextMetrics implements TextMetricsResult {
  public readonly codeUnits: number;
  public readonly characters: number;
  public readonly letters: number;
  public readonly numbers: number;
  public readonly whitespace: number;
  public readonly punctuation: number;
  public readonly symbols: number;
  public readonly emoji: number;
  public readonly lineBreaks: number;

  public readonly words: number;
  public readonly sentences: number;
  public readonly paragraphs: number;

  public readonly averageWordLength: number;
  public readonly shortestWordLength: number;
  public readonly longestWordLength: number;
  public readonly shortestWord: string;
  public readonly longestWord: string;
  public readonly wordLengthDistribution: Readonly< Record< number, number > >;

  public readonly averageSentenceLength: number;
  public readonly shortestSentenceLength: number;
  public readonly longestSentenceLength: number;

  public readonly averageParagraphLength: number;
  public readonly shortestParagraphLength: number;
  public readonly longestParagraphLength: number;
}
