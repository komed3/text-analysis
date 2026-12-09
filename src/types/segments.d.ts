export type SegmentType =
  | 'paragraph' | 'sentence' | 'word' | 'number' | 'punctuation'
  | 'whitespace' | 'symbol' | 'emoji' | 'mark' | 'format' | 'control'
  | 'private' | 'surrogate' | 'unassigned' | 'other';

export interface Segment {
  readonly type: SegmentType;
  readonly text: string;
  readonly start: number;
  readonly end: number;
  readonly length: number;
  readonly wordLike?: boolean;
}

export interface ISegmenter {
  segment ( text: string ) : readonly Segment[];
}

export interface SegmenterOptions {
  locale?: string | string[];
}

export type SegmenterType = 'paragraph' | 'sentence' | 'word' | 'grapheme';
export type Segmenter = new ( options?: SegmenterOptions ) => ISegmenter;
export type SegmenterLike = ISegmenter | Segmenter | SegmenterType;
