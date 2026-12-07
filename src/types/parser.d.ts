import type { Segment } from './segment';
import type { Segmenter } from './segmenter';


export interface ParserOptions {
  locale?: string | string[];
}

export interface ParseResult {
  text: string;
  graphemes: Segment[];
  words: Segment[];
  sentences: Segment[];
}
