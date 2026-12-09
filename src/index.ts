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
export type * from './types/segments';
export type * from './types/syllables';
export type * from './types/tree';


import { TextParser } from './parsing/TextParser';
import { Tree } from './parsing/Tree';
import segmenter, { GraphemeSegmenter, ParagraphSegmenter, resolveSegmenter, SentenceSegmenter, WordSegmenter } from './segmentation';
import syllabifier, { EnglishSyllabifier, GermanSyllabifier, resolveSyllabifier } from './syllables';
import { analyze, factory, TextAnalyzer } from './TextAnalyzer';


export {
  analyze, EnglishSyllabifier, factory, GermanSyllabifier, GraphemeSegmenter,
  ParagraphSegmenter, resolveSegmenter, resolveSyllabifier, segmenter,
  SentenceSegmenter, syllabifier, TextAnalyzer, TextParser, Tree, WordSegmenter
};


const textAnalysis = Object.assign( TextAnalyzer, {
  analyze, EnglishSyllabifier, factory, GermanSyllabifier, GraphemeSegmenter,
  ParagraphSegmenter, resolveSegmenter, resolveSyllabifier, segmenter,
  SentenceSegmenter, syllabifier, TextParser, Tree, WordSegmenter
} );

export default textAnalysis;
