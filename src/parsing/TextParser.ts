import type { ISegmenter } from '../types/segments';


export class TextParser {
  private readonly paragraph: ISegmenter;
  private readonly sentence: ISegmenter;
  private readonly word: ISegmenter;
  private readonly grapheme: ISegmenter;
}
