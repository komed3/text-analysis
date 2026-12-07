import type { Segment } from './segment';
import type { Segmenter } from './segmenter';


export interface ParseResult {
  readonly text: string;
  readonly graphemes: readonly Segment[];
  readonly words: readonly Segment[];
  readonly sentences: readonly Segment[];
}

export interface TextSegmenters {
  grapheme?: Segmenter;
  word?: Segmenter;
  sentence?: Segmenter;
}

export interface ParserOptions {
  locale?: string | string[];
  segmenters?: TextSegmenters;
}
