import type { Segmenter } from '../types/segmenter';
import { IntlSegmenter } from './IntlSegmenter';


export class SentenceSegmenter extends IntlSegmenter implements Segmenter {
  public constructor () { super( 'sentence' ) }
}
