import type { Segment } from './segment';
import type { ISegmenter, Segmenter, SegmenterOptions } from './segmenter';




export interface ParseResult {
  readonly text: string;
  readonly paragraphs: readonly Segment[];
  readonly sentences: readonly Segment[];
  readonly words: readonly Segment[];
  readonly graphemes: readonly Segment[];
}
