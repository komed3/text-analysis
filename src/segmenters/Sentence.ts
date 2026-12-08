import type { ISegmenter, SegmenterOptions } from '../types/segmenter';
import { IntlSegmenter } from './Intl';


export class Sentence extends IntlSegmenter implements ISegmenter {
  public constructor ( options?: SegmenterOptions ) {
    super( 'sentence', () => 'sentence', options );
  }
}
