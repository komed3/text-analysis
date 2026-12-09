export interface Syllable {
  readonly text: string;
  readonly start: number;
  readonly length: number;
}

export interface SyllabificationResult {
  readonly word: string;
  readonly syllables: readonly Syllable[];
  readonly count: number;
}

export interface ISyllabifier {
  syllabify ( word: string ) : SyllabificationResult;
}

export type SyllabifierType = 'english' | 'german';
export type Syllabifier = new () => ISyllabifier;
export type SyllabifierLike = ISyllabifier | Syllabifier | SyllabifierType;
