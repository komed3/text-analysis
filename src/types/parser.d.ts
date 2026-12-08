import type { Segment } from './segment';
import type { ISegmenter, SegmenterCls } from './segmenter';


export interface ParserSegmenters {
  paragraphs: ISegmenter;
  sentences: ISegmenter;
  words: ISegmenter;
  graphemes: ISegmenter;
}

export interface ParserOptions {
  locale?: string | string[];
  segmenters?: {
    paragraphs?: SegmenterCls;
    sentences?: SegmenterCls;
    words?: SegmenterCls;
    graphemes?: SegmenterCls;
  };
}

export interface ParseResult {
  readonly text: string;
  readonly paragraphs: readonly Segment[];
  readonly sentences: readonly Segment[];
  readonly words: readonly Segment[];
  readonly graphemes: readonly Segment[];
}
