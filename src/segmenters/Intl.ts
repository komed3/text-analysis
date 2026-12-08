import type { Segment, SegmentType } from '../types/segment';
import type { ISegmenter, SegmenterOptions } from '../types/segmenter';
import { classifySegment } from './classify';


export class IntlSegmenter implements ISegmenter {
  private readonly segmenter: Intl.Segmenter;

  protected getType ( item: Intl.SegmentData ) : SegmentType {
    return classifySegment( item );
  }

  public constructor ( granularity: Intl.SegmenterOptions[ 'granularity' ], { locale }: SegmenterOptions = {} ) {
    this.segmenter = new Intl.Segmenter( locale, { granularity } );
  }

  public segment ( text: string ) : readonly Segment[] {
    const segments: Segment[] = [];

    for ( const item of this.segmenter.segment( text ) ) segments.push( {
      type: this.getType( item ), text: item.segment, start: item.index, length: item.segment.length,
      ...( item.isWordLike !== undefined ? { wordLike: item.isWordLike } : {} )
    } );

    return segments;
  }
}
