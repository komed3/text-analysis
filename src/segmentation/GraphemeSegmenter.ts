import type { ISegmenter, SegmenterOptions } from '../types/segmentation';
import { IntlSegmenter } from './IntlSegmenter';


export class GraphemeSegmenter extends IntlSegmenter implements ISegmenter {
  public constructor ( options?: SegmenterOptions ) {
    super( 'grapheme', options );
  }
}
