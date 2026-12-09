import type { ISegmenter, Segment, SegmenterOptions, SegmentType } from '../types/segmentation';


export class IntlSegmenter implements ISegmenter {
  private readonly segmenter: Intl.Segmenter;

  protected getType ( item: Intl.SegmentData ) : SegmentType {
    return 'other';
  }

  public constructor ( granularity: Intl.SegmenterOptions[ 'granularity' ], { locale }: SegmenterOptions = {} ) {
    this.segmenter = new Intl.Segmenter( locale, { granularity } );
  }

  public segment ( text: string ) : readonly Segment[] {
    const segments: Segment[] = [];

    for ( const item of this.segmenter.segment( text ) ) {
      const length = item.segment.length;

      segments.push( {
        type: this.getType( item ), text: item.segment, start: item.index, end: item.index + length, length: length,
        ...( item.isWordLike !== undefined ? { wordLike: item.isWordLike } : {} )
      } );
    }

    return segments;
  }
}
