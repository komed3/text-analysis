import type { Segment } from '../types/segment';
import type { ISegmenter, SegmenterOptions } from '../types/segmenter';
import { IntlSegmenter } from './Intl';


export class Grapheme extends IntlSegmenter implements ISegmenter {}
