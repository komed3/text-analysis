import { TextParser } from './parsing/TextParser';
import type { ParserResult } from './types/parser';
import type { ProbeOptions } from './types/probe';


export class Probe {
  public readonly result: ParserResult;

  public constructor ( public readonly text: string, options?: ProbeOptions ) {
    this.result = new TextParser().parse( text );
  }
}


export const probe = ( text: string, options?: ProbeOptions ) => new Probe( text, options );
export const factory = ( options?: ProbeOptions ) => ( text: string ) => probe( text, options );
