import { Paragraph } from '../segmenters/Paragraph';
import { resolveSegmenter } from '../segmenters/resolve';
import type { ParserOptions } from '../types/parser';
import type { ISegmenter } from '../types/segmenter';


export class Parser {
  private readonly paragraphs: ISegmenter;

  public constructor ( { segmenters, options }: ParserOptions = {} ) {
    this.paragraphs = new ( resolveSegmenter( segmenters?.paragraphs ?? Paragraph ) )( options );
  }
}
