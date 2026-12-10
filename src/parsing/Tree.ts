import type { ParserResult } from '../types/parser';
import type { SyllableIterator } from '../types/syllables';
import type { MutableTreeNode, TreeNode } from '../types/tree';


export class Tree {
  public readonly root: TreeNode;

  public constructor ( { text, paragraphs, sentences, words, graphemes }: ParserResult, syllables: SyllableIterator = [] ) {
    const root: MutableTreeNode = { type: 'text', text, start: 0, end: text.length, length: text.length, children: [] };
    const nodes = [ root ];

    const syllableSegments = [ ...syllables ].flatMap( ( { start, syllables } ) => syllables.map( part => ( {
      type: 'syllable' as const, ...part, start: start + part.start, end: start + part.end
    } ) ) );

    const segments = [ ...paragraphs, ...sentences, ...words, ...syllableSegments, ...graphemes ]
      .sort( ( a, b ) => a.start - b.start || b.end - a.end );

    for ( const segment of segments ) {
      while ( nodes.length > 1 && ( nodes.at( -1 )!.start > segment.start || nodes.at( -1 )!.end < segment.end ) )
        nodes.pop();

      const node: MutableTreeNode = { ...segment, children: [] };
      nodes.at( -1 )!.children.push( node );
      nodes.push( node );
    }

    this.root = root;
  }
}
