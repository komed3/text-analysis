import type { ISegmenter } from '../types/segmentation';
import { IntlSegmenter } from './IntlSegmenter';


export class WordSegmenter extends IntlSegmenter implements ISegmenter {}
