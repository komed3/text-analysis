import type { ParserResult } from '../types/parser';
import type { Segment } from '../types/segments';
import type { SyllableIterator } from '../types/syllables';
import type { MutableTreeNode, TreeNode } from '../types/tree';


export class Tree {
  public readonly root: TreeNode;

  public constructor ( { text, paragraphs, sentences, words, graphemes }: ParserResult, syllables: SyllableIterator = [] ) {
    const root: MutableTreeNode = { type: 'text', text, start: 0, length: text.length, children: [] };
    const layers: MutableTreeNode[][] = [ [ root ] ];

    const add = ( segments: readonly Segment[] ) => {
      const indexes = layers.map( () => 0 ), nodes: MutableTreeNode[] = [];

      for ( const segment of segments ) {
        let parent = root;

        for ( let i = layers.length - 1; i >= 0; i-- ) {
          const candidates = layers[ i ];
          let idx = indexes[ i ];

          while ( idx + 1 < candidates.length && candidates[ idx + 1 ].start <= segment.start ) idx++;
          indexes[ i ] = idx;

          const candidate = candidates[ idx ];
          if ( candidate.start + candidate.length >= segment.end ) { parent = candidate; break }
        }

        const node: MutableTreeNode = { ...segment, children: [] };
        parent.children.push( node );
        nodes.push( node );
      }

      layers.push( nodes );
      return nodes;
    };
  }
}
