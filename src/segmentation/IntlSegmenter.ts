import type { ISegmenter, Segment } from '../types/segmentation';


export class IntlSegmenter implements ISegmenter {
  public constructor () {}

  public segment ( text: string ) : readonly Segment[] {}
}
