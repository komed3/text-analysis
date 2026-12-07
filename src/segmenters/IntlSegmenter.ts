import type { Segment } from '../types/segment';
import type { Granularity, Segmenter, SegmenterOptions } from '../types/segmenter';
import { IntlSegmenterCache } from './IntlSegmenterCache';


export class IntlSegmenter implements Segmenter {
  public constructor ( public readonly granularity : Granularity ) {}

  public segment ( text : string, options?: SegmenterOptions ) : Segment[] {
    const segmenter = IntlSegmenterCache.get( options?.locale, this.granularity );
    const segments: Segment[] = [];

    for ( const item of segmenter.segment( text ) ) {
      segments.push( {
        text: item.segment,
        start: item.index,
        end: item.index + item.segment.length,
        ...( item.isWordLike === undefined ? {} : { isWordLike: item.isWordLike } )
      } );
    }

    return segments;
  }
}
