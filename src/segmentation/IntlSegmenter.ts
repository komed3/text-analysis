import type { ISegmenter, Segment, SegmenterOptions, SegmentType } from '../types/segmentation';


export class IntlSegmenter implements ISegmenter {
  private readonly segmenter: Intl.Segmenter;

  protected getType ( item: Intl.SegmentData ) : SegmentType {
    return 'other';
  }

  public constructor ( granularity: Intl.SegmenterOptions[ 'granularity' ], { locale }: SegmenterOptions = {} ) {
    this.segmenter = new Intl.Segmenter( locale, { granularity } );
  }

  public segment ( text: string ) : readonly Segment[] {}
}
