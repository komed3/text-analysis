import type { Segment } from '../types/segment';
import type { ISegmenter } from '../types/segmenter';


const delimiter = /(?:\r\n|[\n\r\u2028\u2029])(?:[^\S\r\n\u2028\u2029]*(?:\r\n|[\n\r\u2028\u2029]))+/gu;


export class Paragraph implements ISegmenter {
  public segment ( text: string ) : readonly Segment[] {
    const segments: Segment[] = [];
    let start = 0;

    return segments;
  }
}
