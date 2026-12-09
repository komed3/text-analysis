import type { ISegmenter, SegmenterOptions } from '../types/segments';
import { IntlSegmenter } from './IntlSegmenter';


export class WordSegmenter extends IntlSegmenter implements ISegmenter {
  public constructor ( options?: SegmenterOptions ) {
    super( 'word', options );
  }
}
