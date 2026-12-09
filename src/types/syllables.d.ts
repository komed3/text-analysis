import { Segment } from './segments';

export interface Syllable {
  readonly text: string;
  readonly start: number;
  readonly length: number;
}

export interface SyllableResult {
  readonly word: string;
  readonly syllables: readonly Syllable[];
  readonly count: number;
}

export type SyllableIterator = Iterable< SyllableResult >;

export interface ISyllabifier {
  syllabify ( word: string ) : SyllableResult;
  each ( segments: readonly Segment[] ) : SyllableIterator;
}
