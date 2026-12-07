import type { Segmenter } from '../types/segmenter';
import { IntlSegmenter } from './IntlSegmenter';


export class WordSegmenter extends IntlSegmenter implements Segmenter {
  public constructor () { super( 'word' ) }
}
