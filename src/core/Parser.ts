import segmenter from '../segmenters';
import type { ParseResult, ParserOptions, TextSegmenters } from '../types/parser';


export class TextParser {
  private readonly segmenters: Required< TextSegmenters >;

  public constructor ( private readonly options: ParserOptions = {} ) {
    const { grapheme, word, sentence } = this.options.segmenters ?? {};

    this.segmenters = {
      grapheme: grapheme ?? segmenter.grapheme(),
      word: word ?? segmenter.word(),
      sentence: sentence ?? segmenter.sentence()
    };
  }

  public parse ( text : string ) : ParseResult {
    const options = { locale: this.options.locale };

    return {
      text,
      graphemes: this.segmenters.grapheme.segment( text, options ),
      words: this.segmenters.word.segment( text, options ),
      sentences: this.segmenters.sentence.segment( text, options )
    };
  }
}
