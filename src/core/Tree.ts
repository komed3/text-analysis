import type { ParseResult } from '../types/parser';
import type { MutableTreeNode, TreeNode } from '../types/tree';


export class Tree {
  public readonly root: TreeNode;

  public constructor ( { text, paragraphs, sentences, words, graphemes }: ParseResult ) {
    const root: MutableTreeNode = { type: 'text', text, start: 0, length: text.length, children: [] };
    const nodes: { node: MutableTreeNode; depth: number }[] = [ { node: root, depth: 0 } ];

    for ( const segments of [ paragraphs, sentences, words, graphemes ] ) for ( const s of segments ) {
      const node: MutableTreeNode = { ...s, children: [] }, end = s.start + s.length;
      let parent = nodes[ 0 ];

      for ( const candidate of nodes ) {
        const { node: curr, depth } = candidate;

        if ( depth > parent.depth && curr.start <= s.start && curr.start + curr.length >= end )
          parent = candidate;
      }

      parent.node.children.push( node );
      nodes.push( { node, depth: parent.depth + 1 } );
    }

    this.root = root;
  }
}
