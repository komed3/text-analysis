import type { ISegmenter, SegmenterOptions } from '../types/segments';
import { IntlSegmenter } from './IntlSegmenter';


export class GraphemeSegmenter extends IntlSegmenter implements ISegmenter {
  public constructor ( options?: SegmenterOptions ) {
    super( 'grapheme', options );
  }
}
