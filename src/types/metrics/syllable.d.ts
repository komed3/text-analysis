import type { SyllabificationResult, SyllabifierLike } from '../syllabifier';


export interface SyllableMetricsOptions {
  syllabifier: SyllabifierLike;
  numbersAsSyllable?: boolean;
}

export interface SyllableMetricsResult {
  readonly words: number;
  readonly numbers: number;
  readonly syllables: number;
  readonly results: readonly SyllabificationResult[];
}
