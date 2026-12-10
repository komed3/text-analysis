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
    return this.words && this.sentences ? 206.835 - 1.015 * this.wordsPerSentence - 84.6 * this.syllablesPerWord : 0;
  }

  public fleschDE () : number {
    return this.words && this.sentences ? 180 - this.wordsPerSentence - 58.5 * this.syllablesPerWord : 0;
  }

  public fleschKincaid () : number {
    return this.words && this.sentences ? 0.39 * this.wordsPerSentence + 11.8 * this.syllablesPerWord - 15.59 : 0;
  }

  public lix () : number {
    return this.words && this.sentences ? this.wordsPerSentence + this.longWordRatio * 100 : 0;
  }
}
