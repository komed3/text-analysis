import type { Segment } from '../types/segment.js';
import type { Segmenter, SegmenterOptions } from '../types/segmenter.js';


export class IntlSegmenter implements Segmenter {
  private granularity: Intl.SegmenterOptions[ 'granularity' ];

  public constructor ( granularity : 'sentence' | 'word' ) {
    this.granularity = granularity;
  }
}
