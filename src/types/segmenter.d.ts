import type { Segment } from './segment.js';


export interface SegmenterOptions {
  locale?: string | string[];
}


export interface Segmenter {
  segment ( text : string, options?: SegmenterOptions ) : Segment[];
}
