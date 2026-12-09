import type { SegmenterLike, SegmenterOptions } from './segments';


export interface TextParserOptions {
  segmenters?: { [ K in 'paragraph' | 'sentence' | 'word' | 'grapheme' ]?: SegmenterLike };
  options?: SegmenterOptions;
}
