import type { Segment } from './segment';


export interface SegmenterOptions {
  locale?: string | string[];
}

export interface ISegmenter {
  segment ( text: string ) : readonly Segment[];
}

export type SegmenterType = 'paragraph' | 'sentence' | 'word' | 'grapheme';
export type Segmenter = new ( options?: SegmenterOptions ) => ISegmenter;
export type SegmenterLike = ISegmenter | Segmenter | SegmenterType;
