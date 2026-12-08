import type { ISegmenter, SegmenterOptions } from '../types/segmenter';
import { IntlSegmenter } from './Intl';


export class Word extends IntlSegmenter implements ISegmenter {
  public constructor ( options?: SegmenterOptions ) { super( 'word', () => 'other', options ) }
}
