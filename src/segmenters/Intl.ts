import type { Segment, SegmentType } from '../types/segment';
import type { SegmenterOptions } from '../types/segmenter';


export class IntlSegmenter {
  private readonly segmenter: Intl.Segmenter;

  public constructor ( granularity: Intl.SegmenterOptions[ 'granularity' ], private readonly options: SegmenterOptions = {} ) {
    this.segmenter = new Intl.Segmenter( options.locale, { granularity } );
  }

  public segment ( text: string, type: ( item: Intl.SegmentData ) => SegmentType ) : readonly Segment[] {
    const segments: Segment[] = [];

    for ( const item of this.segmenter.segment( text ) ) segments.push( {
      type: type( item ), text: item.segment, start: item.index,
      end: item.index + item.segment.length, wordLike: item.isWordLike
    } );

    return segments;
  }
}
