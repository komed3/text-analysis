import type { Segmenter } from '../types/segmenter';
import type { ParserOptions, ParseResult } from '../types/parser';

import { IntlSegmenter } from '../segmenters/IntlSegmenter';
import { ParagraphSegmenter } from '../segmenters/ParagraphSegmenter';


export class TextParser {
  private locale?: string | string[];
  private paragraphs: Segmenter;
  private sentences: Segmenter;
  private words: Segmenter;

  public constructor ( options: ParserOptions = {} ) {
    this.locale = options.locale;
    this.paragraphs = options.paragraphs ?? new ParagraphSegmenter();
    this.sentences = options.sentences ?? new IntlSegmenter( 'sentence' );
    this.words = options.words ?? new IntlSegmenter( 'word' );
  }

  public parse ( text : string ) : ParseResult {
    const options = { locale: this.locale };

    return {
      text,
      paragraphs: this.paragraphs.segment( text, options ),
      sentences: this.sentences.segment( text, options ),
      words: this.words.segment( text, options )
    };
  }
}
