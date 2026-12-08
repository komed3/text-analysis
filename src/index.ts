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
export type * from './types/tree';


import { Parser } from './core/Parser';
import { TextAnalyzer } from './core/TextAnalyzer';
import { Tree } from './core/Tree';

import { Grapheme } from './segmenters/Grapheme';
import { IntlSegmenter } from './segmenters/Intl';
import { Paragraph } from './segmenters/Paragraph';
import { Sentence } from './segmenters/Sentence';
import { Word } from './segmenters/Word';


export { Grapheme, IntlSegmenter, Paragraph, Parser, Sentence, TextAnalyzer, Tree, Word };


export const textAnalyzer = Object.assign( TextAnalyzer, {
  Grapheme, IntlSegmenter, Paragraph, Parser, Sentence, Tree, Word
} );

export default textAnalyzer;
