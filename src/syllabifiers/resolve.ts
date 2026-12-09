import type { ISyllabifier, SyllabifierLike } from '../types/syllabifier';
import { English } from './English';
import { German } from './German';


export const resolveSyllabifier = ( syllabifier: SyllabifierLike ) : ISyllabifier => {
  if ( typeof syllabifier === 'function' ) return new syllabifier();
  if ( typeof syllabifier === 'object' && 'syllabify' in syllabifier ) return syllabifier;

  if ( syllabifier === 'english' ) return new English();
  if ( syllabifier === 'german' ) return new German();

  throw new TypeError( `Invalid syllabifier: ${ syllabifier }` );
};
