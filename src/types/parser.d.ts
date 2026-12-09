import type { Segment, SegmenterLike, SegmenterOptions } from './segments';


export interface ParserOptions {
  segmenters?: { [ K in 'paragraph' | 'sentence' | 'word' | 'grapheme' ]?: SegmenterLike };
  options?: SegmenterOptions;
}

export interface ParserResult {
  readonly text: string;
  readonly paragraphs: readonly Segment[];
  readonly sentences: readonly Segment[];
  readonly words: readonly Segment[];
  readonly graphemes: readonly Segment[];
}
