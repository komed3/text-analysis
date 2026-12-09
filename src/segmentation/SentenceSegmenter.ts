import type { ISegmenter, SegmenterOptions, SegmentType } from '../types/segmentation';
import { IntlSegmenter } from './IntlSegmenter';


export class SentenceSegmenter extends IntlSegmenter implements ISegmenter {
  protected override getType () : SegmentType {
    return 'sentence';
  }

  public constructor ( options?: SegmenterOptions ) {
    super( 'sentence', options );
  }
}
