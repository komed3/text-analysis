import type { ISyllabifier, SyllabificationResult } from '../types/syllabifier';
import { createSyllabificationResult } from './result';


const vowels = /ie|ei|ai|au|äu|eu|aa|ee|oo|[aeiouäöüy]/giu;

const onsets = [
  'sch', 'ch', 'ph', 'th', 'ck', 'tz', 'qu',
  'bl', 'br', 'dr', 'fl', 'fr', 'gl', 'gr',
  'kl', 'kr', 'pl', 'pr', 'tr', 'sp', 'st',
  'pf', 'gn', 'kn', 'sm', 'sn', 'sw'
];


export class German implements ISyllabifier {
  public syllabify ( word: string ) : SyllabificationResult {
    if ( ! word ) return createSyllabificationResult( word, [] );

    const nuclei = [ ...word.matchAll( vowels ) ].map( match => ( {
      start: match.index ?? 0,
      end: ( match.index ?? 0 ) + match[ 0 ].length
    } ) );

    const boundaries: number[] = [];

    for ( let i = 0; i < nuclei.length - 1; i++ ) {
      const cluster = word.slice( nuclei[ i ].end, nuclei[ i + 1 ].start ).toLowerCase();

      if ( ! cluster ) continue;

      const onset = onsets.find( value => cluster.endsWith( value ) );
      const onsetLength = onset?.length ?? 1;

      boundaries.push( nuclei[ i + 1 ].start - onsetLength );
    }

    return createSyllabificationResult( word, boundaries );
  }
}
