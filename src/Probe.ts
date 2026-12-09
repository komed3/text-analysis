import { TextMetrics } from './analysis/TextMetrics';
import { TextParser } from './parsing/TextParser';
import { Tree } from './parsing/Tree';
import { EnglishSyllabifier, resolveSyllabifier } from './syllables';
import type { ParserResult } from './types/parser';
import type { ProbeOptions } from './types/probe';
import type { SyllableIterator } from './types/syllables';
import type { TreeNode } from './types/tree';


export class Probe {
  public readonly result: ParserResult;
  public readonly tree: TreeNode;
  public readonly syllables: SyllableIterator;

  private _textMetrics?: TextMetrics;

  public constructor ( public readonly text: string, { parser, syllabifier = EnglishSyllabifier, syllables }: ProbeOptions = {} ) {
    this.result = new TextParser( parser ).parse( text );
    this.tree = new Tree( this.result ).root;
    this.syllables = resolveSyllabifier( syllabifier ).each( this.result.words, syllables );
  }

  public get textMetrics () : TextMetrics {
    return this._textMetrics ??= new TextMetrics( this.result );
  }
}


export const probe = ( text: string, options?: ProbeOptions ) => new Probe( text, options );
export const factory = ( options?: ProbeOptions ) => ( text: string ) => probe( text, options );
