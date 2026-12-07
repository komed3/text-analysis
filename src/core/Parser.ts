import type { ParserOptions, ParseResult, TextSegmenters } from '../types/parser';
import segmenter from '../segmenters';


export class TextParser {
  private readonly segmenters: Required< TextSegmenters >;

  public constructor ( private readonly options: ParserOptions = {} ) {
    const { grapheme, word, sentence } = this.options.segmenters ?? {};
  }
}
