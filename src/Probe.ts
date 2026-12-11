import { ReadabilityMetrics } from './analysis/ReadabilityMetrics';
import { ReadingDuration } from './analysis/ReadingDuration';
import { SyllableMetrics } from './analysis/SyllableMetrics';
import { TextMetrics } from './analysis/TextMetrics';
import { TextParser } from './parsing/TextParser';
import { Tree } from './parsing/Tree';
import { EnglishSyllabifier, resolveSyllabifier } from './syllables';
import type { ISyllableMetrics, ITextMetrics, ReadingDurationOptions } from './types/analysis';
import type { ParserResult } from './types/parser';
import type { ProbeOptions, ProbeStats } from './types/probe';
import type { SyllableResult } from './types/syllables';
import type { TreeNode } from './types/tree';


export class Probe {
  private readonly textMetrics: ITextMetrics;
  private readonly syllableMetrics: ISyllableMetrics;
  private readonly readabilityMetrics: ReadabilityMetrics;
  private readonly readingDuration: ReadingDuration;

  public readonly result: ParserResult;
  public readonly syllables: readonly SyllableResult[];

  public constructor ( public readonly text: string, { parser, syllabifier = EnglishSyllabifier, syllables }: ProbeOptions = {} ) {
    this.result = new TextParser( parser ).parse( text );
    this.syllables = [ ...resolveSyllabifier( syllabifier ).each( this.result.words, syllables ) ];

    this.textMetrics = new TextMetrics( this.result );
    this.syllableMetrics = new SyllableMetrics( this.syllables );
    this.readabilityMetrics = new ReadabilityMetrics( this.textMetrics, this.syllableMetrics );
    this.readingDuration = new ReadingDuration( this.textMetrics );
  }

  public get stats () : ProbeStats {
    return { text: this.textMetrics, syllables: this.syllableMetrics };
  }

  public get readability () : ReadabilityMetrics {
    return this.readabilityMetrics;
  }

  public tree () : TreeNode {
    return new Tree( this.result, this.syllables ).root;
  }

  public duration ( options?: ReadingDurationOptions ) : number {
    return this.readingDuration.calculate( options );
  }
}


export const probe = ( text: string, options?: ProbeOptions ) => new Probe( text, options );
export const factory = ( options?: ProbeOptions ) => ( text: string ) => probe( text, options );
