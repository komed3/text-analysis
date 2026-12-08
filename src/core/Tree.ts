import type { ParseResult } from '../types/parser';
import type { MutableTreeNode, TreeNode } from '../types/tree';


export class Tree {
  public readonly root: TreeNode;

  public constructor ( { text, paragraphs, sentences, words, graphemes }: ParseResult ) {
    const root: MutableTreeNode = { type: 'text', text, start: 0, length: text.length, children: [] };
    const nodes: { node: MutableTreeNode; depth: number }[] = [ { node: root, depth: 0 } ];

    for ( const segments of [ paragraphs, sentences, words, graphemes ] ) for ( const segment of segments ) {
      const end = segment.start + segment.length;
      let parent = root, depth = 0;

      for ( const candidate of nodes ) {
        const { node, depth: level } = candidate;

        if ( level > depth && node.start <= segment.start && node.start + node.length >= end ) {
          parent = node;
          depth = level;
        }
      }

      const node: MutableTreeNode = { ...segment, children: [] };

      parent.children.push( node );
      nodes.push( { node, depth: depth + 1 } );
    }

    for ( const { node } of nodes )
      node.children.sort( ( a, b ) => a.start - b.start );

    this.root = root;
  }
}
