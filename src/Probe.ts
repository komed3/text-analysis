import { TextParser } from './parsing/TextParser';
import { Tree } from './parsing/Tree';
import { EnglishSyllabifier, resolveSyllabifier } from './syllables';
import type { ParserResult } from './types/parser';
import type { ProbeOptions } from './types/probe';
import type { SyllabifierLike, SyllabifierOptions, SyllableIterator } from './types/syllables';
import type { TreeNode } from './types/tree';


export class Probe {
  public readonly result: ParserResult;
  private treeNode?: TreeNode;

  public constructor ( public readonly text: string, private readonly options: ProbeOptions = {} ) {
    this.result = new TextParser( options?.parser ).parse( text );
  }

  public tree () : TreeNode {
    return this.treeNode ??= new Tree( this.result ).root;
  }

  public syllables ( syllabifier?: SyllabifierLike, options?: SyllabifierOptions ) : SyllableIterator {
    return resolveSyllabifier( syllabifier ?? this.options.syllables?.syllabifier ?? EnglishSyllabifier )
      .each( this.result.words, { ...this.options.syllables?.options, ...options } );
  }
}


export const probe = ( text: string, options?: ProbeOptions ) => new Probe( text, options );
export const factory = ( options?: ProbeOptions ) => ( text: string ) => probe( text, options );
