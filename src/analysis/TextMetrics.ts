import type { ParserResult } from '../types/parser';


const emptySentence = /^\s*$/u;
const lineBreak = /\r\n|[\n\r\u2028\u2029]/gu;


export class TextMetrics {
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
  public readonly totalWordLength: number;
  public readonly averageWordLength: number;
  public readonly medianWordLength: number;
  public readonly shortestWordLength: number;
  public readonly longestWordLength: number;
  public readonly shortestWord: string;
  public readonly longestWord: string;
  public readonly wordLengthDistribution: Readonly< Record< number, number > >;

  public readonly sentences: number;
  public readonly totalSentenceLength: number;
  public readonly averageSentenceLength: number;
  public readonly medianSentenceLength: number;
  public readonly shortestSentenceLength: number;
  public readonly longestSentenceLength: number;

  public readonly paragraphs: number;
  public readonly totalParagraphLength: number;
  public readonly averageParagraphLength: number;
  public readonly medianParagraphLength: number;
  public readonly shortestParagraphLength: number;
  public readonly longestParagraphLength: number;

  private getStats ( values: readonly number[] ) {
    if ( ! values.length ) return { total: 0, average: 0, median: 0, min: 0, max: 0 };

    const sorted = [ ...values ].sort( ( a, b ) => a - b );
    const total = sorted.reduce( ( sum, value ) => sum + value, 0 );
    const middle = Math.floor( sorted.length / 2 );

    return {
      total, average: total / sorted.length,
      median: sorted.length % 2 ? sorted[ middle ] : ( sorted[ middle - 1 ] + sorted[ middle ] ) / 2,
      min: sorted[ 0 ], max: sorted[ sorted.length - 1 ]
    };
  }

  public constructor ( { text, sentences, paragraphs, words, graphemes }: ParserResult ) {
    const validSentences = sentences.filter( ( { text } ) => ! emptySentence.test( text ) );
    const wordSegments = words.filter( ( { type, wordLike } ) => wordLike || type === 'word' || type === 'number' );
    const wordLengths: number[] = [], sentenceLengths: number[] = [], paragraphLengths: number[] = [];
    const distribution: Record< number, number > = {};

    let graphemeIdx = 0;
    let letters = 0, numbers = 0, whitespace = 0, punctuation = 0, symbols = 0, emoji = 0;
    let shortestWord = '', longestWord = '', shortestLen = Infinity, longestLen = 0;

    for ( const { type } of graphemes ) {
      if ( type === 'word' ) letters++;
      else if ( type === 'number' ) numbers++;
      else if ( type === 'whitespace' ) whitespace++;
      else if ( type === 'punctuation' ) punctuation++;
      else if ( type === 'symbol' ) symbols++;
      else if ( type === 'emoji' ) emoji++;
    }

    for ( const { text, start, end } of wordSegments ) {
      let length = 0;

      while ( graphemeIdx < graphemes.length && graphemes[ graphemeIdx ].start < start ) graphemeIdx++;
      while ( graphemeIdx < graphemes.length && graphemes[ graphemeIdx ].start < end ) length++, graphemeIdx++;

      wordLengths.push( length );
      distribution[ length ] = ( distribution[ length ] ?? 0 ) + 1;

      if ( length < shortestLen ) shortestWord = text, shortestLen = length;
      if ( length > longestLen ) longestWord = text, longestLen = length;
    }

    let wordIdx = 0;

    for ( const { start, end } of validSentences ) {
      let count = 0;

      while ( wordIdx < wordSegments.length && wordSegments[ wordIdx ].start < start ) wordIdx++;
      while ( wordIdx < wordSegments.length && wordSegments[ wordIdx ].start < end ) count++, wordIdx++;

      sentenceLengths.push( count );
    }

    wordIdx = 0;

    for ( const { start, end } of paragraphs ) {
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
    this.totalWordLength = wordStats.total;
    this.averageWordLength = wordStats.average;
    this.medianWordLength = wordStats.median;
    this.shortestWordLength = wordStats.min;
    this.longestWordLength = wordStats.max;
    this.shortestWord = shortestWord;
    this.longestWord = longestWord;
    this.wordLengthDistribution = distribution;

    this.sentences = validSentences.length;
    this.totalSentenceLength = sentenceStats.total;
    this.averageSentenceLength = sentenceStats.average;
    this.medianSentenceLength = sentenceStats.median;
    this.shortestSentenceLength = sentenceStats.min;
    this.longestSentenceLength = sentenceStats.max;

    this.paragraphs = paragraphs.length;
    this.totalParagraphLength = paragraphStats.total;
    this.averageParagraphLength = paragraphStats.average;
    this.medianParagraphLength = paragraphStats.median;
    this.shortestParagraphLength = paragraphStats.min;
    this.longestParagraphLength = paragraphStats.max;
  }
}
