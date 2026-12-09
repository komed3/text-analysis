import { resolveSyllabifier } from '../syllabifiers/resolve';
import type { SyllableMetricsOptions, SyllableMetricsResult } from '../types/metrics/syllable';
import type { ParseResult } from '../types/parser';
import type { SyllabificationResult } from '../types/syllabifier';


export class SyllableMetrics implements SyllableMetricsResult {
  public readonly results: readonly SyllabificationResult[];

  public readonly words: number;
  public readonly numbers: number;
  public readonly syllables: number;

  public constructor ( { words }: ParseResult, { syllabifier, numbersAsSyllable = false }: SyllableMetricsOptions ) {
    const engine = resolveSyllabifier( syllabifier ), results: SyllabificationResult[] = [];
    let wordCount = 0, numberCount = 0, syllableCount = 0;

    for ( const { type, text, length } of words ) {
      if ( type === 'word' ) {
        const result = engine.syllabify( text );
        results.push( result );
        wordCount++, syllableCount += result.count;
      }

      else if ( type === 'number' && numbersAsSyllable ) {
        results.push( { word: text, syllables: [ { text: text, start: 0, length: length } ], count: 1 } );
        numberCount++, syllableCount++;
      }
    }

    this.results = results;

    this.words = wordCount;
    this.numbers = numberCount;
    this.syllables = syllableCount;
  }
}
