import type { Segment } from './segment';
import type { SegmenterLike, SegmenterOptions } from './segmenter';


export interface ParserOptions {
  segmenters?: { [ K in 'paragraphs' | 'sentences' | 'words' | 'graphemes' ]?: SegmenterLike };
  options?: SegmenterOptions;
}

export interface ParseResult {
  readonly text: string;
  readonly paragraphs: readonly Segment[];
  readonly sentences: readonly Segment[];
  readonly words: readonly Segment[];
  readonly graphemes: readonly Segment[];
}
