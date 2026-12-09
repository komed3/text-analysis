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
export type * from './types/syllabifier';
export type * from './types/tree';

export type * from './types/metrics/syllable';
export type * from './types/metrics/text';


import { Parser } from './core/Parser';
import { TextAnalyzer } from './core/TextAnalyzer';
import { Tree } from './core/Tree';

import { classifySegment } from './segmenters/classify';
import { Grapheme } from './segmenters/Grapheme';
import { IntlSegmenter } from './segmenters/Intl';
import { Paragraph } from './segmenters/Paragraph';
import { resolveSegmenter } from './segmenters/resolve';
import { Sentence } from './segmenters/Sentence';
import { Word } from './segmenters/Word';

import { English } from './syllabifiers/English';
import { German } from './syllabifiers/German';
import { resolveSyllabifier } from './syllabifiers/resolve';

import { SyllableMetrics } from './metrics/SyllableMetrics';
import { TextMetrics } from './metrics/TextMetrics';


export {
  classifySegment, English, German, Grapheme, IntlSegmenter, Paragraph,
  Parser, resolveSegmenter, resolveSyllabifier, Sentence, SyllableMetrics,
  TextAnalyzer, TextMetrics, Tree, Word
};


export const textAnalyzer = Object.assign( TextAnalyzer, {
  classifySegment, English, German, Grapheme, IntlSegmenter, Paragraph,
  Parser, resolveSegmenter, resolveSyllabifier, Sentence, SyllableMetrics,
  TextMetrics, Tree, Word
} );

export default textAnalyzer;
