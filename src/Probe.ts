import { TextParser } from './parsing/TextParser';
import type { ParserResult } from './types/parser';


export class Probe {
  public readonly result: ParserResult;

  public constructor ( text: string ) {
    this.result = new TextParser().parse( text );
  }
}


export const probe = ( text: string ) => new Probe( text );
export const factory = () => ( text: string ) => probe( text );
