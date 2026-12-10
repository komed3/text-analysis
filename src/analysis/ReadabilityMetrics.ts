import type { ISyllablesMetrics, ITextMetrics } from '../types/analysis';


export class ReadabilityMetrics {
  private readonly wordsPerSentence: number;
  private readonly syllablesPerWord: number;

  public constructor ( private readonly text: ITextMetrics, private readonly syllables: ISyllablesMetrics ) {
    this.wordsPerSentence = this.text.sentences.count ? this.text.words.count / this.text.sentences.count : 0;
    this.syllablesPerWord = syllables.words.count ? syllables.words.total / syllables.words.count : 0;
  }

  public fleschReadingEase () : number {
    const { words: { count: wc }, sentences: { count: sc } } = this.text;
    return wc && sc ? 206.835 - 1.015 * this.wordsPerSentence - 84.6 * this.syllablesPerWord : 0;
  }

  public fleschDE () : number {
    const { words: { count: wc }, sentences: { count: sc } } = this.text;
    return wc && sc ? 180 - this.wordsPerSentence - 58.5 * this.syllablesPerWord : 0;
  }
}
