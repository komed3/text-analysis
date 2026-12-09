/**
 * Text Analysis
 *
 * Library for text analysis, linguistic statistics and readability metrics.
 *
 * @author Paul Köhler (komed3)
 * @license MIT
 * @version 1.0.0
 */


export type * from './types/segments';
export type * from './types/syllables';


import segmenter, { GraphemeSegmenter, ParagraphSegmenter, resolveSegmenter, SentenceSegmenter, WordSegmenter } from './segmentation';
import syllabifier, { EnglishSyllabifier, GermanSyllabifier, resolveSyllabifier } from './syllables';


export {
  EnglishSyllabifier, GermanSyllabifier, GraphemeSegmenter, ParagraphSegmenter,
  resolveSegmenter, resolveSyllabifier, segmenter, SentenceSegmenter, syllabifier,
  WordSegmenter
};
