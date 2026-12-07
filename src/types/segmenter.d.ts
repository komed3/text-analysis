import type { Segment } from './segment';


export type Granularity = 'grapheme' | 'word' | 'sentence';

export interface SegmenterOptions {
  locale?: string | string[];
}

export interface Segmenter {
  segment ( text : string, options?: SegmenterOptions ) : Segment[];
}
