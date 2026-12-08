import { Grapheme } from '../segmenters/Grapheme';
import { Paragraph } from '../segmenters/Paragraph';
import { Sentence } from '../segmenters/Sentence';
import { Word } from '../segmenters/Word';
import type { ParseResult, ParserOptions, ParserSegmenters } from '../types/parser';


export class Parser {
  private readonly segmenters: ParserSegmenters;

  public constructor ( { locale, segmenters }: ParserOptions = {} ) {
    this.segmenters = {
      paragraphs: new ( segmenters?.graphemes ?? Paragraph )(),
      sentences: new ( segmenters?.sentences ?? Sentence )(),
      words: new ( segmenters?.words ?? Word )(),
      graphemes: new ( segmenters?.graphemes ?? Grapheme )()
    };
  }

  public parse ( text: string ) : ParseResult {}
}
