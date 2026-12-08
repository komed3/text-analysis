import type { ParseResult } from '../types/parser';
import type { MutableTreeNode, TreeNode } from '../types/tree';


export class Tree {
  public readonly root: TreeNode;

  public constructor ( { text, paragraphs, sentences, words, graphemes }: ParseResult ) {
    const root: MutableTreeNode = { type: 'text', text, start: 0, length: text.length, children: [] };
    const nodes: { node: MutableTreeNode; depth: number }[] = [ { node: root, depth: 0 } ];
  }
}
