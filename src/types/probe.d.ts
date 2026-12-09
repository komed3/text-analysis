import type { ParserOptions } from './parser';
import type { SyllabifierOptions } from './syllables';


export interface ProbeOptions {
  parser?: ParserOptions;
  syllables?: SyllabifierOptions;
}
