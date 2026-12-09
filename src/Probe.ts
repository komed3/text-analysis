import { TextParser } from './parsing/TextParser';
import { Tree } from './parsing/Tree';
import { EnglishSyllabifier, resolveSyllabifier } from './syllables';
import type { ParserResult } from './types/parser';
import type { ProbeOptions } from './types/probe';
import type { SyllableIterator } from './types/syllables';
import type { TreeNode } from './types/tree';


export class Probe {
  public readonly result: ParserResult;

  private treeNode?: TreeNode;
  private syllableIterator?: SyllableIterator;

  public constructor ( public readonly text: string, private readonly options: ProbeOptions = {} ) {
    this.result = new TextParser( options?.parser ).parse( text );
  }

  public tree () : TreeNode {
    return this.treeNode ??= new Tree( this.result ).root;
  }

  public syllables () : SyllableIterator {
    const { syllabifier = EnglishSyllabifier, options } = this.options.syllables ?? {};
    return this.syllableIterator ??= resolveSyllabifier( syllabifier ).each( this.result.words, options );
  }
}


export const probe = ( text: string, options?: ProbeOptions ) => new Probe( text, options );
export const factory = ( options?: ProbeOptions ) => ( text: string ) => probe( text, options );
