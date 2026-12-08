import type { Segment } from './segment';
import type { ISegmenter } from './segmenter';


export interface ParserOptions {
  locale?: string | string[];
  paragraphs?: ISegmenter;
  sentences?: ISegmenter;
  words?: ISegmenter;
  graphemes?: ISegmenter;
}

export interface ParseResult {
  readonly text: string;
  readonly paragraphs: readonly Segment[];
  readonly sentences: readonly Segment[];
  readonly words: readonly Segment[];
  readonly graphemes: readonly Segment[];
}
