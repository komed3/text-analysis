import type { Segment, SegmentType } from './segments';


export interface Nucleus {
  readonly start: number;
  readonly end: number;
}

export interface Syllable extends Nucleus {
  readonly text: string;
  readonly length: number;
}

export interface SyllabifierOptions {
  types?: readonly SegmentType[];
  counts?: Partial< Record< SegmentType, boolean > >;
}

export interface SyllableResult {
  readonly word: string;
  readonly syllables: readonly Syllable[];
  readonly count: number;
}

export type SyllableIterator = Iterable< SyllableResult >;

export interface ISyllabifier {
  syllabify ( word: string ) : SyllableResult;
  each ( segments: readonly Segment[], options?: SyllabifierOptions ) : SyllableIterator;
}

export type SyllabifierType = 'english' | 'german';
export type Syllabifier = new () => ISyllabifier;
export type SyllabifierLike = ISyllabifier | Syllabifier | SyllabifierType;
