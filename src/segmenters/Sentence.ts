import type { SegmentType } from '../types/segment';
import type { ISegmenter, SegmenterOptions } from '../types/segmenter';
import { IntlSegmenter } from './Intl';


export class Sentence extends IntlSegmenter implements ISegmenter {
  protected override getType () : SegmentType {
    return 'sentence';
  }

  public constructor ( options?: SegmenterOptions ) {
    super( 'sentence', options );
  }
}
