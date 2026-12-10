import type { Distribution, Frequency, ITextMetrics, Metric } from '../types/analysis';
import type { ParserResult } from '../types/parser';
import type { Segment } from '../types/segments';


const emptySentence = /^\s*$/u;
const lineBreak = /\r\n|[\n\r\u2028\u2029]/gu;


export class TextMetrics implements ITextMetrics {
  private readonly wordSegments: readonly Segment[];
  private frequency?: Frequency;

  public readonly codeUnits: number;
  public readonly characters: number;
  public readonly letters: number;
  public readonly numbers: number;
  public readonly whitespace: number;
  public readonly punctuation: number;
  public readonly symbols: number;
  public readonly emoji: number;
  public readonly lineBreaks: number;

  public readonly words: Metric;
  public readonly sentences: Metric;
  public readonly paragraphs: Metric;

  public readonly shortestWord: string;
  public readonly longestWord: string;
  public readonly uppercase: number;
  public readonly uppercaseRatio: number;
  public readonly hasNumbers: boolean;

  public constructor ( private readonly result: ParserResult ) {}

  public wordLengthDistribution () : Distribution {}

  public sentenceLengthDistribution () : Distribution {}

  public paragraphLengthDistribution () : Distribution {}

  public wordFrequency () : Frequency {}

  public uniqueWords () : readonly string[] {}

  public hapaxLegomena () : readonly string[] {}

  public shortWords () : readonly string[] {}

  public longWords () : readonly string[] {}
}
