import type { Segment } from '../types/segment.js';
import type { Segmenter, SegmenterOptions } from '../types/segmenter.js';


export class IntlSegmenter implements Segmenter {
  private granularity: Intl.SegmenterOptions[ 'granularity' ];

  public constructor ( granularity : 'sentence' | 'word' ) {
    this.granularity = granularity;
  }

  public segment ( text : string, options?: SegmenterOptions ) : Segment[] {
    const segmenter = new Intl.Segmenter( options?.locale, { granularity: this.granularity } );
    const segments: Segment[] = [];

    for ( const item of segmenter.segment( text ) ) {
      if ( this.granularity === 'word' && ! item.isWordLike ) continue;
      segments.push( { text: item.segment, start: item.index, end: item.index + item.segment.length } );
    }

    return segments;
  }
}
