import type { ProbeOptions } from './types/probe';


export class Probe {
  public constructor ( public readonly text: string, options?: ProbeOptions ) {}
}


export const probe = ( text: string, options?: ProbeOptions ) => new Probe( text, options );
export const factory = ( options?: ProbeOptions ) => ( text: string ) => probe( text, options );
