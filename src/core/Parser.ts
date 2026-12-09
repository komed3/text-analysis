import { resolveSegmenter } from '../segmenters/resolve';
import type { ParserOptions } from '../types/parser';
import type { ISegmenter } from '../types/segmenter';


export class Parser {
  private readonly paragraph: ISegmenter;
  private readonly sentence: ISegmenter;
  private readonly word: ISegmenter;
  private readonly grapheme: ISegmenter;

  public constructor ( { segmenters, options }: ParserOptions = {} ) {
    this.paragraph = resolveSegmenter( segmenters?.paragraph ?? 'paragraph' );
    this.sentence = resolveSegmenter( segmenters?.sentence ?? 'sentence', options );
    this.word = resolveSegmenter( segmenters?.word ?? 'word', options );
    this.grapheme = resolveSegmenter( segmenters?.grapheme ?? 'grapheme', options );
  }
}
