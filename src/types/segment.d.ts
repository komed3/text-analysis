export type SegmentType =
  | 'paragraph' | 'sentence' | 'word' | 'number' | 'punctuation'
  | 'whitespace' | 'symbol' | 'emoji' | 'other';

export interface Segment {
  readonly type: SegmentType;
  readonly text: string;
  readonly start: number;
  readonly length: number;
  readonly wordLike?: boolean;
}
