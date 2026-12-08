import { Grapheme } from '../segmenters/Grapheme';
import { Paragraph } from '../segmenters/Paragraph';
import { Sentence } from '../segmenters/Sentence';
import { Word } from '../segmenters/Word';
import type { ParseResult, ParserOptions, ParserSegmenters } from '../types/parser';


export class Parser {
  private readonly segmenters: ParserSegmenters;

  public constructor ( { segmenters, options }: ParserOptions = {} ) {
    this.segmenters = {
      paragraphs: new ( segmenters?.paragraphs ?? Paragraph )( options ),
      sentences: new ( segmenters?.sentences ?? Sentence )( options ),
      words: new ( segmenters?.words ?? Word )( options ),
      graphemes: new ( segmenters?.graphemes ?? Grapheme )( options )
    };
  }

  public parse ( text: string ) : ParseResult {
    const { paragraphs, sentences, words, graphemes } = this.segmenters;

    return {
      text, paragraphs: paragraphs.segment( text ), sentences: sentences.segment( text ),
      words: words.segment( text ), graphemes: graphemes.segment( text )
    };
  }
}
