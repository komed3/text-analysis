import type { ParserResult } from '../types/parser';
import type { Segment } from '../types/segments';
import type { SyllableIterator } from '../types/syllables';
import type { MutableTreeNode, TreeNode } from '../types/tree';


export class Tree {
  public readonly root: TreeNode;

  public constructor ( { text, paragraphs, sentences, words, graphemes }: ParserResult, syllables: SyllableIterator = [] ) {
    const root: MutableTreeNode = { type: 'text', text, start: 0, length: text.length, children: [] };
    const layers: MutableTreeNode[][] = [ [ root ] ];
  }
}
