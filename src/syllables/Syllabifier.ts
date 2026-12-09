import type { ISyllabifier, Nucleus, SyllableResult } from '../types/syllables';


export abstract class Syllabifier implements ISyllabifier {
  protected abstract readonly vowels: RegExp;
  protected abstract readonly onsets: readonly string[];

  protected adjustNuclei ( word: string, nuclei: Nucleus[] ) : void {}

  public syllabify ( word: string ) : SyllableResult {
    if ( ! word ) return { word, syllables: [], count: 0 };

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
  }
}