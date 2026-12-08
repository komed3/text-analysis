import type { Segment } from '../types/segment';
import type { ISegmenter, SegmenterOptions } from '../types/segmenter';
import { IntlSegmenter } from './Intl';


export class Sentence extends IntlSegmenter implements ISegmenter {
  public constructor ( options?: SegmenterOptions ) { super( 'sentence', options ) }

  public override segment ( text: string ) : readonly Segment[] {
    return super.segment( text, () => 'sentence' );
  }
}
