import type { Segment } from '../types/segments';
import type { ISyllabifier, Nucleus, SyllabifierOptions, SyllableIterator, SyllableResult } from '../types/syllables';


export abstract class Syllabifier implements ISyllabifier {
  protected abstract readonly vowels: RegExp;
  protected abstract readonly onsets: readonly string[];

  protected adjustNuclei ( word: string, nuclei: Nucleus[] ) : void {}

  public syllabify ( word: string ) : SyllableResult {
    if ( ! word ) return { word, start: 0, syllables: [], count: 0 };

    const nuclei: Nucleus[] = [ ...word.matchAll( this.vowels ) ].map( match => ( {
      start: match.index ?? 0, end: ( match.index ?? 0 ) + match[ 0 ].length
    } ) );

    this.adjustNuclei( word, nuclei );
    const boundaries: number[] = [];

    for ( let i = 0; i < nuclei.length - 1; i++ ) {
      const cluster = word.slice( nuclei[ i ].end, nuclei[ i + 1 ].start ).toLowerCase();
      if ( ! cluster ) continue;

      const onsetLength = this.onsets.find( v => cluster.endsWith( v ) )?.length ?? 1;
      boundaries.push( nuclei[ i + 1 ].start - onsetLength );
    }

    const positions = [ 0, ...boundaries, word.length ];
    const syllables = positions.slice( 0, -1 ).map( ( start, i ) => {
      const end = positions[ i + 1 ];
      return { text: word.slice( start, end ), start, end, length: end - start };
    } );

    return { word, start: 0, syllables, count: syllables.length };
  }

  public *each ( segments: readonly Segment[], { types = [ 'word', 'number' ] }: SyllabifierOptions = {} ) : SyllableIterator {
    for ( const { type, text, start, length } of segments ) {
      if ( ! types.includes( type ) ) continue;

      if ( type === 'word' ) yield { ...this.syllabify( text ), start };
      else yield { word: text, start, syllables: [ { text, start: 0, end: length, length } ], count: 1 };
    }
  }
}
