import type { Distribution, ISyllablesMetrics, Metric } from '../types/analysis';
import type { SyllableIterator } from '../types/syllables';
import { getDistribution, getMetric } from './utils';


export class SyllablesMetrics implements ISyllablesMetrics {
  private readonly lengths: readonly number[];
  private readonly wordLengths: readonly number[];

  public readonly count: number;
  public readonly total: number;
  public readonly average: number;
  public readonly median: number;
  public readonly min: number;
  public readonly max: number;

  public readonly words: Metric;

  public readonly shortestSyllable: string;
  public readonly longestSyllable: string;

  public constructor ( syllables: SyllableIterator ) {
    const lengths: number[] = [], wordLengths: number[] = [];
    let shortestSyllable = '', longestSyllable = '', shortestLen = Infinity, longestLen = 0;

    for ( const { syllables: parts } of syllables ) {
      wordLengths.push( parts.length );

      for ( const { text, length } of parts ) {
        lengths.push( length );

        if ( length < shortestLen ) shortestSyllable = text, shortestLen = length;
        if ( length > longestLen ) longestSyllable = text, longestLen = length;
      }
    }

    const { count, total, average, median, min, max } = getMetric( lengths );
    this.count = count, this.total = total, this.average = average;
    this.median = median, this.min = min, this.max = max;

    this.words = getMetric( wordLengths );

    this.shortestSyllable = shortestSyllable;
    this.longestSyllable = longestSyllable;

    this.lengths = lengths;
    this.wordLengths = wordLengths;
  }

  public syllableLengthDistribution () : Distribution {
    return getDistribution( this.lengths );
  }

  public syllablesPerWordDistribution () : Distribution {
    return getDistribution( this.wordLengths );
  }

  public monosyllabicWords () : number {
    return this.syllablesPerWordDistribution()[ 1 ] ?? 0;
  }

  public polysyllabicWords ( min: number = 3 ) : number {
    return Object.entries( this.syllablesPerWordDistribution() ).reduce(
      ( total, [ c, words ] ) => Number( c ) >= min ? total + words : total, 0
    );
  }
}
