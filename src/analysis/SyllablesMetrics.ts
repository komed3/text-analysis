import type { Distribution, Metric } from '../types/analysis';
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
    const syllableLengths: number[] = [], distribution: Record< number, number > = {};
    let shortestSyllable = '', longestSyllable = '', shortestLen = Infinity, longestLen = -Infinity;

    for ( const { syllables: parts } of syllables ) for ( const { text, length } of parts ) {
      syllableLengths.push( length );
      distribution[ length ] = ( distribution[ length ] ?? 0 ) + 1;

      if ( length < shortestLen ) shortestSyllable = text, shortestLen = length;
      if ( length > longestLen ) longestSyllable = text, longestLen = length;
    }

    const sorted = [ ...syllableLengths ].sort( ( a, b ) => a - b );
    const count = sorted.length, total = sorted.reduce( ( sum, length ) => sum + length, 0 );
    const middle = Math.floor( count / 2 );

    this.count = count;
    this.total = total;
    this.average = count ? total / count : 0;
    this.median = count ? count % 2 ? sorted[ middle ] : ( sorted[ middle - 1 ] + sorted[ middle ] ) / 2 : 0;
    this.min = count ? sorted[ 0 ] : 0;
    this.max = count ? sorted[ count - 1 ] : 0;

    this.shortestSyllable = shortestSyllable;
    this.longestSyllable = longestSyllable;
    this.syllableLengthDistribution = distribution;
  }
}
