import { TextParser } from './parsing/TextParser';
import { Tree } from './parsing/Tree';
import { EnglishSyllabifier } from './syllables';
import type { ParserResult } from './types/parser';
import type { SyllableIterator } from './types/syllables';
import type { TreeNode } from './types/tree';


export class Probe {
  public readonly result: ParserResult;
  public readonly tree: TreeNode;
  public readonly syllables: SyllableIterator;

  public constructor ( text: string ) {
    this.result = new TextParser().parse( text );
    this.tree = new Tree( this.result ).root;
    this.syllables = new EnglishSyllabifier().each( this.result.words );
  }
}


export const probe = ( text: string ) => new Probe( text );
export const factory = () => ( text: string ) => probe( text );
