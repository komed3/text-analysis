export type SegmentType = unknown;

export interface Segment {
  readonly type: SegmentType;
  readonly text: string;
  readonly start: number;
  readonly end: number;
  readonly wordLike?: boolean;
}
