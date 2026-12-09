import { resolveSegmenter } from '../segmentation';
import type { ParserOptions, ParserResult } from '../types/parser';
import type { ISegmenter } from '../types/segments';


export class TextParser {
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

  public parse ( text: string ) : ParserResult {
    return {
      text,
      paragraphs: this.paragraph.segment( text ),
      sentences: this.sentence.segment( text ),
      words: this.word.segment( text ),
      graphemes: this.grapheme.segment( text )
    };
  }
}
