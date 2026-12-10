/**
 * Text Analysis
 *
 * Library for text analysis, linguistic statistics and readability metrics.
 *
 * @author Paul Köhler (komed3)
 * @license MIT
 * @version 1.0.0
 */


export type * from './types/analysis';
export type * from './types/parser';
export type * from './types/probe';
export type * from './types/segments';
export type * from './types/syllables';
export type * from './types/tree';


import { ReadabilityMetrics } from './analysis/ReadabilityMetrics';
import { ReadingDuration } from './analysis/ReadingDuration';
import { SyllablesMetrics } from './analysis/SyllablesMetrics';
import { TextMetrics } from './analysis/TextMetrics';
import { TextParser } from './parsing/TextParser';
import { Tree } from './parsing/Tree';
import { factory, probe, Probe } from './Probe';
import segmenter, { GraphemeSegmenter, ParagraphSegmenter, resolveSegmenter, SentenceSegmenter, WordSegmenter } from './segmentation';
import syllabifier, { EnglishSyllabifier, GermanSyllabifier, resolveSyllabifier } from './syllables';


export {
  EnglishSyllabifier, factory, GermanSyllabifier, GraphemeSegmenter, ParagraphSegmenter,
  probe, Probe, ReadabilityMetrics, ReadingDuration, resolveSegmenter, resolveSyllabifier,
  segmenter, SentenceSegmenter, syllabifier, SyllablesMetrics, TextMetrics, TextParser,
  Tree, WordSegmenter
};


export const textprobe = Object.assign( Probe, {
  EnglishSyllabifier, factory, GermanSyllabifier, GraphemeSegmenter, ParagraphSegmenter,
  probe, ReadabilityMetrics, ReadingDuration, resolveSegmenter, resolveSyllabifier,
  segmenter, SentenceSegmenter, syllabifier, SyllablesMetrics, TextMetrics, TextParser,
  Tree, WordSegmenter
} );

export default textprobe;
