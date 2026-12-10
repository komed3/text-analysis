import type { Metric } from '../types/analysis';


export const getMetric = ( values: readonly number[] ) : Metric => {
  if ( ! values.length ) return { count: 0, total: 0, average: 0, median: 0, min: 0, max: 0 };

  const sorted = [ ...values ].sort( ( a, b ) => a - b ), count = sorted.length;
  const total = sorted.reduce( ( sum, v ) => sum + v, 0 ), middle = Math.floor( count / 2 );

  return {
    count, total, average: total / count, min: sorted[ 0 ], max: sorted[ count - 1 ],
    median: count % 2 ? sorted[ middle ] : ( sorted[ middle - 1 ] + sorted[ middle ] ) / 2
  };
};
