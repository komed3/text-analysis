import type { ParserOptions } from './parser';
import type { SyllabifierLike, SyllabifierOptions } from './syllables';


export interface ProbeOptions {
  parser?: ParserOptions;
  syllables?: {
    syllabifier?: SyllabifierLike;
    options?: SyllabifierOptions;
  };
}
