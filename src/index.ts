/**
 * Text Analysis
 *
 * Library for text analysis, linguistic statistics and readability metrics.
 *
 * @author Paul Köhler (komed3)
 * @license MIT
 * @version 1.0.0
 */


export type * from './types/parser';
export type * from './types/segment';
export type * from './types/segmenter';


import { Parser } from './core/Parser';

import { IntlSegmenter } from './segmenters/IntlSegmenter';
import { IntlSegmenterCache } from './segmenters/IntlSegmenterCache';
import segmenters from './segmenters';
