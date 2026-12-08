import type { Segment } from '../types/segment';
import type { ISegmenter, SegmenterOptions } from '../types/segmenter';


export class IntlSegmenter implements ISegmenter {
  private static readonly cache = new Map< string, Intl.Segmenter >();
  private readonly segmenter: Intl.Segmenter;

  public constructor ( granularity: Intl.SegmenterOptions[ 'granularity' ], private readonly options: SegmenterOptions = {} ) {
    this.segmenter = new Intl.Segmenter( options.locale, { granularity } );
  }

  public segment ( text: string ) : readonly Segment[] {
    return [];
  }
}
