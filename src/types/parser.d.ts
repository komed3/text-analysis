import type { Segment } from './segment';
import type { Segmenter } from './segmenter';


export interface ParserOptions {
  locale?: string | string[];
  paragraphs?: Segmenter;
  sentences?: Segmenter;
  words?: Segmenter;
}

export interface ParseResult {
  readonly text: string;
  readonly paragraphs: Segment[];
  readonly sentences: Segment[];
  readonly words: Segment[];
}
