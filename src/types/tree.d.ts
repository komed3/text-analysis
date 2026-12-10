import type { SegmentType } from './segments';


export interface TreeNode {
  readonly type: 'text' | 'syllable' | SegmentType;
  readonly text: string;
  readonly start: number;
  readonly end: number;
  readonly length: number;
  readonly wordLike?: boolean;
  readonly children: readonly TreeNode[];
}

export interface MutableTreeNode extends Omit< TreeNode, 'children' > {
  children: MutableTreeNode[];
}
