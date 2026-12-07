import { ParagraphSegmenter } from '../segmenters/ParagraphSegmenter';
import { SentenceSegmenter } from '../segmenters/SentenceSegmenter';
import { WordSegmenter } from '../segmenters/WordSegmenter';
import type { ParseResult, ParserOptions } from '../types/parser';
import type { Segmenter } from '../types/segmenter';


export class TextParser {
  private locale?: string | string[];
  private paragraphs: Segmenter;
  private sentences: Segmenter;
  private words: Segmenter;

  public constructor ( options: ParserOptions = {} ) {
    this.locale = options.locale;
    this.paragraphs = options.paragraphs ?? new ParagraphSegmenter();
    this.sentences = options.sentences ?? new SentenceSegmenter;
    this.words = options.words ?? new WordSegmenter;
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
