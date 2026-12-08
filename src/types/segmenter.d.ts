import type { Segment } from './segment';


export interface SegmenterOptions {
  locale?: string | string[];
}

export interface ISegmenter {
  readonly granularity?: Intl.SegmenterOptions[ 'granularity' ];
  segment ( text: string ) : readonly Segment[];
}

export type SegmenterCls = new ( options?: SegmenterOptions ) => ISegmenter;
