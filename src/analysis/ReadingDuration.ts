import type { ITextMetrics, ReadingDurationOptions } from '../types/analysis';


export class ReadingDuration {
  public constructor ( private readonly text: ITextMetrics ) {}

  public calculate ( { wordsPerMinute = 200, sentencePause = 0, paragraphPause = 0 }: ReadingDurationOptions = {} ) : number {
    return this.text.words.count / wordsPerMinute * 60 +
      Math.max( 0, this.text.sentences.count - 1 ) * sentencePause +
      Math.max( 0, this.text.paragraphs.count - 1 ) * paragraphPause;
  }
}
