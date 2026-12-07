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

import segmenters from './segmenters';
import { IntlSegmenter } from './segmenters/IntlSegmenter';
import { IntlSegmenterCache } from './segmenters/IntlSegmenterCache';


export { IntlSegmenter, IntlSegmenterCache, Parser, segmenters };


export const textAnalysis = Object.assign( {}, {
  IntlSegmenter, IntlSegmenterCache, Parser, segmenters
} );

export default textAnalysis;

