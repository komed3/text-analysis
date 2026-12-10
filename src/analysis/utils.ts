import type { Distribution, Metric } from '../types/analysis';
import type { Segment } from '../types/segments';


export const getMetric = ( values: readonly number[] ) : Metric => {
  if ( ! values.length ) return { count: 0, total: 0, average: 0, median: 0, min: 0, max: 0 };

  const sorted = [ ...values ].sort( ( a, b ) => a - b ), count = sorted.length;
  const total = sorted.reduce( ( sum, v ) => sum + v, 0 ), middle = Math.floor( count / 2 );

  return {
    count, total, average: total / count, min: sorted[ 0 ], max: sorted[ count - 1 ],
    median: count % 2 ? sorted[ middle ] : ( sorted[ middle - 1 ] + sorted[ middle ] ) / 2
  };
};


export const getRangeLengths = ( ranges: readonly Segment[], segments: readonly Segment[], valid?: ( item: Segment ) => boolean ) : number[] => {
  const length = segments.length, lengths: number[] = [];
  let idx = 0;

  for ( const { start, end, ...segment } of ranges ) {
    if ( valid && ! valid( { start, end, ...segment } ) ) continue;

    let count = 0;
    while ( idx < length && segments[ idx ].start < start ) idx++;
    while ( idx < length && segments[ idx ].start < end ) count++, idx++;

    lengths.push( count );
  }

  return lengths;
};


export const getDistribution = ( values: readonly number[] ) : Distribution => values.reduce< Record< number, number > >(
  ( result, v ) => { result[ v ] = ( result[ v ] ?? 0 ) + 1; return result }, {}
);
