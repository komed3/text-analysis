import type { SyllableMetrics } from '../analysis/SyllableMetrics';
import type { TextMetrics } from '../analysis/TextMetrics';
import type { ParserOptions } from './parser';
import type { SyllabifierLike, SyllabifierOptions } from './syllables';


export interface ProbeOptions {
  parser?: ParserOptions;
  syllabifier?: SyllabifierLike;
  syllables?: SyllabifierOptions;
}

export interface ProbeStats {
  readonly text: TextMetrics;
  readonly syllables: SyllableMetrics;
}
