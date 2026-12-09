import { TextParser } from './parsing/TextParser';
import { Tree } from './parsing/Tree';
import type { ParserResult } from './types/parser';
import type { TreeNode } from './types/tree';


export class Probe {
  public readonly result: ParserResult;
  public readonly tree: TreeNode;

  public constructor ( text: string ) {
    this.result = new TextParser().parse( text );
    this.tree = new Tree( this.result ).root;
  }
}


export const probe = ( text: string ) => new Probe( text );
export const factory = () => ( text: string ) => probe( text );
