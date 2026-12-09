import type { ISyllabifier, SyllabificationResult } from '../types/syllabifier';
import { createSyllabificationResult } from './result';


const vowels = /eau|igh|ai|ay|au|aw|ea|ee|ei|ey|ie|oa|oe|oi|oo|ou|ow|ue|ui|oy|[aeiouy]/giu;
const silentE = /[b-df-hj-np-tv-z]e$/iu, silentEExceptions = /(?:le|ye|ue|oe|ee)$/iu;

const onsets = [
  'spl', 'spr', 'squ', 'str', 'scr', 'shr', 'thr',
  'bl', 'br', 'ch', 'cl', 'cr', 'dr', 'fl', 'fr',
  'gl', 'gr', 'ph', 'pl', 'pr', 'sc', 'sh', 'sk',
  'sl', 'sm', 'sn', 'sp', 'st', 'sw', 'th', 'tr',
  'tw', 'wh', 'wr'
];


export class English implements ISyllabifier {
  public syllabify ( word: string ) : SyllabificationResult {
    if ( ! word ) return createSyllabificationResult( word, [] );

    const nuclei = [ ...word.matchAll( vowels ) ].map( match => ( {
      start: match.index ?? 0, end: ( match.index ?? 0 ) + match[ 0 ].length
    } ) );

    if ( nuclei.length > 1 && silentE.test( word ) && ! silentEExceptions.test( word ) )
      if ( nuclei[ nuclei.length - 1 ].end === word.length ) nuclei.pop();

    const boundaries: number[] = [];

    for ( let i = 0; i < nuclei.length - 1; i++ ) {
      const cluster = word.slice( nuclei[ i ].end, nuclei[ i + 1 ].start ).toLowerCase();
      if ( ! cluster ) continue;

      const onsetLength = onsets.find( v => cluster.endsWith( v ) )?.length ?? 1;
      boundaries.push( nuclei[ i + 1 ].start - onsetLength );
    }

    return createSyllabificationResult( word, boundaries );
  }
}
