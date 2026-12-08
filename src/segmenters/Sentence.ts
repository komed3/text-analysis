import { ISegmenter } from '../types/segmenter';
import { IntlSegmenter } from './Intl';

export class Sentence extends IntlSegmenter implements ISegmenter {
  public constructor () { super() }
}
