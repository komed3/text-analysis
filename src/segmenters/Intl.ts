import type { Segment } from '../types/segment';
import type { ISegmenter, SegmenterOptions } from '../types/segmenter';


const cache = new Map< string, Intl.Segmenter >();


export class IntlSegmenter implements ISegmenter {
  public constructor ( private readonly options: SegmenterOptions = {} ) {}

  public segment ( text: string ) : readonly Segment[] {
    return [];
  }
}
