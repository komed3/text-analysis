import type { ParseResult } from '../types/parser';
import type { SyllableMetricsOptions, SyllableMetricsResult } from '../types/metrics/syllable';
import { resolveSyllabifier } from '../syllabifiers/resolve';


export class SyllableMetrics implements SyllableMetricsResult {
  public readonly words: number;
  public readonly numbers: number;
  public readonly syllables: number;
  public readonly results: readonly SyllabificationResult[];
}
