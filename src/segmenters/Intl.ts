import type { Segment, SegmentType } from '../types/segment';
import type { ISegmenter, SegmenterOptions } from '../types/segmenter';


export class IntlSegmenter implements ISegmenter {
  private readonly segmenter: Intl.Segmenter;

  public constructor (
    public readonly granularity: Intl.SegmenterOptions[ 'granularity' ],
    private readonly cb: ( item: Intl.SegmentData ) => SegmentType,
    { locale }: SegmenterOptions = {}
  ) {
    this.segmenter = new Intl.Segmenter( locale, { granularity } );
  }

  public segment ( text: string ) : readonly Segment[] {
    const segments: Segment[] = [];

    for ( const item of this.segmenter.segment( text ) ) segments.push( {
      type: this.cb( item ), text: item.segment, start: item.index, length: item.segment.length,
      ...( item.isWordLike !== undefined ? { wordLike: item.isWordLike } : {} )
    } );

    return segments;
  }
}
