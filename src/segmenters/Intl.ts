import type { Segment } from '../types/segment';
import type { ISegmenter, SegmenterOptions } from '../types/segmenter';
import { classifySegment } from './classify';


export class IntlSegmenter implements ISegmenter {
  private readonly segmenter: Intl.Segmenter;

  public constructor ( granularity: Intl.SegmenterOptions[ 'granularity' ], { locale }: SegmenterOptions = {} ) {
    this.segmenter = new Intl.Segmenter( locale, { granularity } );
  }

  public segment ( text: string ) : readonly Segment[] {
    const segments: Segment[] = [];

    for ( const item of this.segmenter.segment( text ) ) segments.push( {
      type: classifySegment( item ), text: item.segment, start: item.index, length: item.segment.length,
      ...( item.isWordLike !== undefined ? { wordLike: item.isWordLike } : {} )
    } );

    return segments;
  }
}
