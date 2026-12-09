import { resolveSyllabifier } from '../syllabifiers/resolve';
import type { SyllableMetricsOptions, SyllableMetricsResult } from '../types/metrics/syllable';
import type { ParseResult } from '../types/parser';
import type { SyllabificationResult } from '../types/syllabifier';


export class SyllableMetrics implements SyllableMetricsResult {
  public readonly words: number;
  public readonly numbers: number;
  public readonly syllables: number;
  public readonly results: readonly SyllabificationResult[];

  public constructor ( { words }: ParseResult, { syllabifier, numbersAsSyllable = false }: SyllableMetricsOptions ) {
    const engine = resolveSyllabifier( syllabifier ), results: SyllabificationResult[] = [];
  }
}
