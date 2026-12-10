import type { Distribution, Frequency, ITextMetrics, Metric } from '../types/analysis';
import type { ParserResult } from '../types/parser';
import type { Segment } from '../types/segments';
import { getDistribution, getMetric, getRangeLengths } from './utils';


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

    const wordLengths = getRangeLengths( this.wordSegments, graphemes );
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

    for ( const [ idx, length ] of wordLengths.entries() ) {
      const word = this.wordSegments[ idx ].text;

      if ( length < shortestLen ) shortestWord = word, shortestLen = length;
      if ( length > longestLen ) longestWord = word, longestLen = length;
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
    this.sentences = getMetric( getRangeLengths( sentences, this.wordSegments, ( { text } ) => ! EMPTY.test( text ) ) );
    this.paragraphs = getMetric( getRangeLengths( paragraphs, this.wordSegments ) );

    this.shortestWord = shortestWord;
    this.longestWord = longestWord;
    this.uppercase = uppercase;
    this.uppercaseRatio = letters ? uppercase / letters : 0;
    this.hasNumbers = numbers > 0;
  }

  public wordLengthDistribution () : Distribution {
    return getDistribution( getRangeLengths( this.wordSegments, this.result.graphemes ) );
  }

  public sentenceLengthDistribution () : Distribution {
    return getDistribution( getRangeLengths( this.result.sentences, this.wordSegments, ( { text } ) => ! EMPTY.test( text ) ) );
  }

  public paragraphLengthDistribution () : Distribution {
    return getDistribution( getRangeLengths( this.result.paragraphs, this.wordSegments ) );
  }

  public wordFrequency () : Frequency {
    return this.frequency ??= this.wordSegments.reduce< Record< string, number > >( ( freq, { text } ) => {
      const word = text.normalize( 'NFC' ).toLowerCase();
      freq[ word ] = ( freq[ word ] ?? 0 ) + 1;

      return freq;
    }, Object.create( null ) );
  }

  public uniqueWords () : readonly string[] {
    return Object.keys( this.wordFrequency() );
  }

  public hapaxLegomena () : readonly string[] {
    return Object.entries( this.wordFrequency() ).filter( ( [ , c ] ) => c === 1 ).map( ( [ word ] ) => word );
  }

  public shortWords ( max: number = 3 ) : readonly string[] {
    return Object.keys( this.wordFrequency() ).filter( word => [ ...word ].length <= max );
  }

  public longWords ( min: number = 7 ) : readonly string[] {
    return Object.keys( this.wordFrequency() ).filter( word => [ ...word ].length >= min );
  }

  public shortWordRatio ( max: number = 3 ) : number {
    return this.wordSegments.filter( ( { text } ) => [ ...text ].length <= max ).length / this.wordSegments.length || 0;
  }

  public longWordRatio ( min: number = 7 ) : number {
    return this.wordSegments.filter( ( { text } ) => [ ...text ].length >= min ).length / this.wordSegments.length || 0;
  }

  public honoresR () : number {
    const frequency = Object.values( this.wordFrequency() ), count = this.wordSegments.length;
    const vocabulary = frequency.length, hapax = frequency.filter( c => c === 1 ).length;

    return count > 1 && vocabulary > hapax ? 100 * Math.log( count ) / ( 1 - hapax / vocabulary ) : 0;
  }
}
