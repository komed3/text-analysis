import type { ISegmenter, SegmenterOptions } from '../types/segmentation';
import { IntlSegmenter } from './IntlSegmenter';


export class WordSegmenter extends IntlSegmenter implements ISegmenter {
  public constructor ( options?: SegmenterOptions ) {
    super( 'word', options );
  }
}
