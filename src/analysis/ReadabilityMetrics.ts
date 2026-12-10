import type { ISyllablesMetrics, ITextMetrics } from '../types/analysis';


export class ReadabilityMetrics {
  private readonly words: number;
  private readonly sentences: number;
  private readonly syllables: number;
  private readonly syllabifiedWords: number;
  private readonly wordsPerSentence: number;
  private readonly syllablesPerWord: number;
  private readonly longWordRatio: number;
  private readonly monosyllabicWords: number;
  private readonly polysyllabicWords: number;
  private readonly letters: number;
  private readonly characters: number;

  public constructor ( text: ITextMetrics, syllables: ISyllablesMetrics ) {
    const distribution = syllables.syllablesPerWordDistribution();

    this.words = text.words.count;
    this.sentences = text.sentences.count;
    this.syllables = syllables.words.total;
    this.syllabifiedWords = syllables.words.count;

    this.wordsPerSentence = this.sentences ? this.words / this.sentences : 0;
    this.syllablesPerWord = this.syllabifiedWords ? this.syllables / this.syllabifiedWords : 0;

    this.longWordRatio = text.longWordRatio();
    this.monosyllabicWords = distribution[ 1 ] ?? 0;
    this.polysyllabicWords = Object.entries( distribution ).reduce(
      ( total, [ c, words ] ) => Number( c ) >= 3 ? total + words : total, 0
    );

    this.letters = text.letters;
    this.characters = text.letters + text.numbers;
  }

  public fleschReadingEase () : number {
    return this.words && this.sentences && this.syllabifiedWords
      ? 206.835 - 1.015 * this.wordsPerSentence - 84.6 * this.syllablesPerWord
      : 0;
  }

  public fleschDE () : number {
    return this.words && this.sentences && this.syllabifiedWords
      ? 180 - this.wordsPerSentence - 58.5 * this.syllablesPerWord
      : 0;
  }

  public fleschKincaid () : number {
    return this.words && this.sentences && this.syllabifiedWords
      ? 0.39 * this.wordsPerSentence + 11.8 * this.syllablesPerWord - 15.59
      : 0;
  }

  public lix () : number {
    return this.words && this.sentences
      ? this.wordsPerSentence + this.longWordRatio * 100
      : 0;
  }

  public wstf () : readonly [ number, number, number, number ] {
    if ( ! this.syllabifiedWords || ! this.sentences ) return [ 0, 0, 0, 0 ];

    const h = this.polysyllabicWords / this.syllabifiedWords * 100, s = this.wordsPerSentence;
    const l = this.longWordRatio * 100, m = this.monosyllabicWords / this.syllabifiedWords * 100;

    return [
      0.1935 * h + 0.1672 * s + 0.1297 * l - 0.0327 * m - 0.8750,
      0.2007 * h + 0.1682 * s + 0.1373 * l - 2.7790,
      0.2963 * h + 0.1905 * s - 1.1144,
      0.2744 * h + 0.2656 * s - 1.6930
    ];
  }

  public automatedReadabilityIndex () : number {
    return this.words && this.sentences
      ? 4.71 * ( this.characters / this.words ) + 0.5 * this.wordsPerSentence - 21.43
      : 0;
  }

  public colemanLiau () : number {
    return this.words
      ? 0.0588 * ( this.letters * 100 / this.words ) - 0.296 * ( this.sentences * 100 / this.words ) - 15.8
      : 0;
  }

  public gunningFog () : number {
    return this.words && this.sentences && this.syllabifiedWords
      ? 0.4 * ( this.wordsPerSentence + this.polysyllabicWords / this.syllabifiedWords * 100 )
      : 0;
  }

  public smog () : number {
    return this.words && this.sentences && this.syllabifiedWords
      ? 1.043 * Math.sqrt( this.polysyllabicWords * 30 / this.sentences ) + 3.1291
      : 0;
  }
}
