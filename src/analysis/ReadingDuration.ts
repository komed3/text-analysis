import type { ITextMetrics, ReadingDurationOptions } from '../types/analysis';


export class ReadingDuration {
  public constructor ( private readonly text: ITextMetrics ) {}

  public calculate ( { wordsPerMinute = 200, sentencePause = 0, paragraphPause = 0 }: ReadingDurationOptions = {} ) : number {
    return 0;
  }
}
