/**
 * Text Analysis
 *
 * Library for text analysis, linguistic statistics and readability metrics.
 *
 * @author Paul Köhler (komed3)
 * @license MIT
 * @version 1.0.0
 */


export type * from './types/segmentation';


import segmenter, { GraphemeSegmenter, ParagraphSegmenter, resolveSegmenter, SentenceSegmenter, WordSegmenter } from './segmentation';


export {
  GraphemeSegmenter, ParagraphSegmenter, resolveSegmenter, segmenter, SentenceSegmenter, WordSegmenter
};

