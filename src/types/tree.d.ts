import type { Segment, SegmentType } from './segments';


export interface TreeNode extends Omit< Segment, 'type' > {
  readonly type: 'text' | 'syllable' | SegmentType;
  readonly children: readonly TreeNode[];
}

export interface MutableTreeNode extends Omit< TreeNode, 'children' > {
  children: MutableTreeNode[];
}
