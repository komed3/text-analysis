import type { ParseResult, ParserOptions } from '../types/parser';


export class Parser {
  public constructor ( { locale, segmenters }: ParserOptions = {} ) {}

  public parse ( text: string ) : ParseResult {}
}
