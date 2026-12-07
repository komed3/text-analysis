import type { Segment } from './segment';
import type { Segmenter } from './segmenter';


export interface ParserOptions {
  locale?: string | string[];
}

export interface ParseResult {
  text: string;
  graphemes: Segment[];
  words: Segment[];
  sentences: Segment[];
}

export interface TextSegmenters {
  grapheme: Segmenter;
  word: Segmenter;
  sentence: Segmenter;
}
