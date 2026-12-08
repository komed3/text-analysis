import type { Segment } from './segment';


export interface ISegmenter {
  segment ( text: string ) : readonly Segment[];
}
