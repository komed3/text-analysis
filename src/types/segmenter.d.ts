import type { Segment } from './segment';


export interface SegmenterOptions {
  locale?: string | string[];
}

export interface ISegmenter {
  segment ( text: string ) : readonly Segment[];
}

export type SegmenterCls = new ( options?: SegmenterOptions ) => ISegmenter;
