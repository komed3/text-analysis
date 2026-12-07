import type { ParserOptions, ParseResult, TextSegmenters } from '../types/parser';
import segmenter from '../segmenters';


export class TextParser {
  private readonly options: ParserOptions;
  private readonly segmenters: TextSegmenters;
}
