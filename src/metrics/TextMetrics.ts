import type { TextLengthStats, TextMetricsResult } from '../types/metrics/text';
import type { ParseResult } from '../types/parser';


const emptySentence = /^\s*$/u;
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

  private getStats ( values: readonly number[] ) : TextLengthStats {
    if ( ! values.length ) return { average: 0, min: 0, max: 0 };

    let min = values[ 0 ], max = values[ 0 ], total = 0;
    for ( const v of values ) min = Math.min( min, v ), max = Math.max( max, v ), total += v;
    return { average: total / values.length, min, max };
  }

  public constructor ( { text, sentences, paragraphs, words, graphemes }: ParseResult ) {
    sentences = sentences.filter( ( { text } ) => ! emptySentence.test( text ) );

    const wordSegments = words.filter( ( { type, wordLike } ) => wordLike || type === 'word' || type === 'number' );
    const wordLengths: number[] = [], sentenceLengths: number[] = [], paragraphLengths: number[] = [];
    const distribution: Record< number, number > = {};

    let graphemeIdx = 0, letters = 0, numbers = 0, whitespace = 0, punctuation = 0, symbols = 0, emoji = 0;
    let shortestWord = '', longestWord = '', shortestLen = Infinity, longestLen = 0;

    for ( const { type } of graphemes ) {
      if ( type === 'word' ) letters++;
      else if ( type === 'number' ) numbers++;
      else if ( type === 'whitespace' ) whitespace++;
      else if ( type === 'punctuation' ) punctuation++;
      else if ( type === 'symbol' ) symbols++;
      else if ( type === 'emoji' ) emoji++;
    }

    for ( const { text, start, length } of wordSegments ) {
      const end = start + length;
      let len = 0;

      while ( graphemeIdx < graphemes.length && graphemes[ graphemeIdx ].start < start ) graphemeIdx++;
      while ( graphemeIdx < graphemes.length && graphemes[ graphemeIdx ].start < end ) len++, graphemeIdx++;

      wordLengths.push( len );
      distribution[ len ] = ( distribution[ len ] ?? 0 ) + 1;

      if ( len < shortestLen ) shortestWord = text, shortestLen = len;
      if ( len > longestLen ) longestWord = text, longestLen = len;
    }

    let wordIdx = 0;

    for ( const { start, length } of sentences ) {
      const end = start + length;
      let count = 0;

      while ( wordIdx < wordSegments.length && wordSegments[ wordIdx ].start < start ) wordIdx++;
      while ( wordIdx < wordSegments.length && wordSegments[ wordIdx ].start < end ) count++, wordIdx++;

      sentenceLengths.push( count );
    }

    wordIdx = 0;

    for ( const { start, length } of paragraphs ) {
      const end = start + length;
      let count = 0;

      while ( wordIdx < wordSegments.length && wordSegments[ wordIdx ].start < start ) wordIdx++;
      while ( wordIdx < wordSegments.length && wordSegments[ wordIdx ].start < end ) count++, wordIdx++;

      paragraphLengths.push( count );
    }

    const wordStats = this.getStats( wordLengths );
    const sentenceStats = this.getStats( sentenceLengths );
    const paragraphStats = this.getStats( paragraphLengths );

    this.codeUnits = text.length;
    this.characters = graphemes.length;
    this.letters = letters;
    this.numbers = numbers;
    this.whitespace = whitespace;
    this.punctuation = punctuation;
    this.symbols = symbols;
    this.emoji = emoji;
    this.lineBreaks = text.match( lineBreak )?.length ?? 0;

    this.words = wordSegments.length;
    this.sentences = sentences.length;
    this.paragraphs = paragraphs.length;

    this.averageWordLength = wordStats.average;
    this.shortestWordLength = wordStats.min;
    this.longestWordLength = wordStats.max;
    this.shortestWord = shortestWord;
    this.longestWord = longestWord;
    this.wordLengthDistribution = distribution;

    this.averageSentenceLength = sentenceStats.average;
    this.shortestSentenceLength = sentenceStats.min;
    this.longestSentenceLength = sentenceStats.max;

    this.averageParagraphLength = paragraphStats.average;
    this.shortestParagraphLength = paragraphStats.min;
    this.longestParagraphLength = paragraphStats.max;
  }
}
