import type { Segment } from '../types/segment';
import type { ISegmenter } from '../types/segmenter';


export class Paragraph implements ISegmenter {
  public segment ( text: string ) : readonly Segment[] {
    return [];
  }
}
