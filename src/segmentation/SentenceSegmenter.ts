import type { ISegmenter, SegmenterOptions, SegmentType } from '../types/segments';
import { IntlSegmenter } from './IntlSegmenter';


export class SentenceSegmenter extends IntlSegmenter implements ISegmenter {
  protected override getType () : SegmentType {
    return 'sentence';
  }

  public constructor ( options?: SegmenterOptions ) {
    super( 'sentence', options );
  }
}
