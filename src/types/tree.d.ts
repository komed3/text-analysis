import type { SegmentType } from './segment';


export interface TreeNode {
  readonly type: 'text' | SegmentType;
  readonly text: string;
  readonly start: number;
  readonly length: number;
  readonly wordLike?: boolean;
  readonly children: readonly TreeNode[];
}
