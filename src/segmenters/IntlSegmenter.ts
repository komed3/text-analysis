import type { Segment } from '../types/segment';
import type { Granularity, Segmenter, SegmenterOptions } from '../types/segmenter';
import { IntlSegmenterCache } from './IntlSegmenterCache';


export class IntlSegmenter implements Segmenter {
  private granularity: Granularity;

  public constructor ( granularity : Granularity ) {
    this.granularity = granularity;
  }
}
