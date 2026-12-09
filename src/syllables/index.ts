import type { ISyllabifier, SyllabifierLike } from '../types/syllables';
import { EnglishSyllabifier } from './EnglishSyllabifier';
import { GermanSyllabifier } from './GermanSyllabifier';


const factory = {
  english: () => new EnglishSyllabifier(),
  german: () => new GermanSyllabifier()
} as const;


export { EnglishSyllabifier, GermanSyllabifier };
export default factory;


export const resolveSyllabifier = ( syllabifier: SyllabifierLike ) : ISyllabifier => {
  if ( typeof syllabifier === 'string' && syllabifier in factory ) return factory[ syllabifier ]();
  if ( typeof syllabifier === 'function' ) return new syllabifier();
  if ( typeof syllabifier === 'object' && 'syllabify' in syllabifier ) return syllabifier;

  throw new TypeError( `Invalid syllabifier: ${ JSON.stringify( syllabifier ) }` );
}
