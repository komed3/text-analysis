import type { Segment } from './segment.js';
import type { Segmenter } from './segmenter.js';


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
