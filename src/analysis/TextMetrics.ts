import type { Distribution, Frequency, ITextMetrics, Metric } from '../types/analysis';
import type { ParserResult } from '../types/parser';
import type { Segment } from '../types/segments';
import { getMetric } from './utils';


const EMPTY = /^\s*$/u;
const LINEBREAK = /\r\n|[\n\r\u2028\u2029]/gu;
const UPPER = /\p{Lu}/u;


export class TextMetrics implements ITextMetrics {
  private readonly wordSegments: readonly Segment[];
  private frequency?: Frequency;

  private getRangeLengths ( segments: readonly Segment[], valide: ( segment: Segment ) => boolean = () => true ) : number[] {
    const len = this.wordSegments.length, lengths: number[] = [];
    let idx = 0;

    for ( const segment of segments ) {
      if ( ! valide( segment ) ) continue;

      const { start, end } = segment;
      let count = 0;

      while ( idx < len && this.wordSegments[ idx ].start < start ) idx++;
      while ( idx < len && this.wordSegments[ idx ].start < end ) count++, idx++;

      lengths.push( count );
    }

    return lengths;
  }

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

    const len = graphemes.length, wordLengths: number[] = [];
    let letters = 0, numbers = 0, whitespace = 0, punctuation = 0, symbols = 0, emoji = 0, uppercase = 0;
    let idx = 0, shortestWord = '', longestWord = '', shortestLen = Infinity, longestLen = 0;

    for ( const { type, text } of graphemes ) {
      if ( type === 'word' ) letters++, uppercase += UPPER.test( text ) ? 1 : 0;
      else if ( type === 'number' ) numbers++;
      else if ( type === 'whitespace' ) whitespace++;
      else if ( type === 'punctuation' ) punctuation++;
      else if ( type === 'symbol' ) symbols++;
      else if ( type === 'emoji' ) emoji++;
    }

    for ( const { text, start, end } of this.wordSegments ) {
      let length = 0;

      while ( idx < len && graphemes[ idx ].start < start ) idx++;
      while ( idx < len && graphemes[ idx ].start < end ) length++, idx++;

      wordLengths.push( length );
      if ( length < shortestLen ) shortestWord = text, shortestLen = length;
      if ( length > longestLen ) longestWord = text, longestLen = length;
    }

    this.codeUnits = text.length;
    this.characters = graphemes.length;
    this.letters = letters;
    this.numbers = numbers;
    this.whitespace = whitespace;
    this.punctuation = punctuation;
    this.symbols = symbols;
    this.emoji = emoji;
    this.lineBreaks = text.match( LINEBREAK )?.length ?? 0;

    this.words = getMetric( wordLengths );
    this.sentences = getMetric( this.getRangeLengths( sentences, ( { text } ) => ! EMPTY.test( text ) ) );
    this.paragraphs = getMetric( this.getRangeLengths( paragraphs ) );

    this.shortestWord = shortestWord;
    this.longestWord = longestWord;
    this.uppercase = uppercase;
    this.uppercaseRatio = letters ? uppercase / letters : 0;
    this.hasNumbers = numbers > 0;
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
