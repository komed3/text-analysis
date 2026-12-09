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
