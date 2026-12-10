import type { Distribution, Frequency, ITextMetrics, Metric } from '../types/analysis';
import type { ParserResult } from '../types/parser';
import type { Segment } from '../types/segments';


const EMPTY = /^\s*$/u;
const LINEBREAK = /\r\n|[\n\r\u2028\u2029]/gu;
const UPPER = /\p{Lu}/u;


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

  public constructor ( private readonly result: ParserResult ) {
    const { text, words, sentences, paragraphs, graphemes } = result;
    this.wordSegments = words.filter( ( { type, wordLike } ) => wordLike || type === 'word' || type === 'number' );

    const wordLengths: number[] = [];
    let graphemeIdx = 0;
    let letters = 0, numbers = 0, whitespace = 0, punctuation = 0, symbols = 0, emoji = 0, uppercase = 0;
    let shortestWord = '', longestWord = '', shortestLen = Infinity, longestLen = 0;

    for ( const { type, text } of graphemes ) {
      if ( type === 'word' ) letters++, uppercase += UPPER.test( text ) ? 1 : 0;
      else if ( type === 'number' ) numbers++;
      else if ( type === 'whitespace' ) whitespace++;
      else if ( type === 'punctuation' ) punctuation++;
      else if ( type === 'symbol' ) symbols++;
      else if ( type === 'emoji' ) emoji++;
    }
  }

  public wordLengthDistribution () : Distribution {}

  public sentenceLengthDistribution () : Distribution {}

  public paragraphLengthDistribution () : Distribution {}

  public wordFrequency () : Frequency {}

  public uniqueWords () : readonly string[] {}

  public hapaxLegomena () : readonly string[] {}

  public shortWords () : readonly string[] {}

  public longWords () : readonly string[] {}
}
