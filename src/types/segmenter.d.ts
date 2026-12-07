import type { Segment } from './segment';


export interface SegmenterOptions {
  locale?: string | string[];
}

export interface Segmenter {
  segment ( text : string, options?: SegmenterOptions ) : Segment[];
}
