import type { Segment } from '../types/segment.js';
import type { Segmenter } from '../types/segmenter.js';


const SEP = /(?:\r\n|[\n\r\u2028\u2029])[^\S\r\n\u2028\u2029]*(?:(?:\r\n|[\n\r\u2028\u2029])[^\S\r\n\u2028\u2029]*)+/g;


export class ParagraphSegmenter implements Segmenter {
  public segment ( text : string ) : Segment[] {
    const segments: Segment[] = [];
    let start = 0;

    const add = ( end : number ) : void => {
      let from = start, to = end;

      while ( from < to && /\s/u.test( text[ from ] ) ) from++;
      while ( to > from && /\s/u.test( text[ to - 1 ] ) ) to--;

      if ( from < to ) segments.push( { text: text.slice( from, to ), start: from, end: to } );
    };

    for ( const match of text.matchAll( SEP ) ) {
      add( match.index );
      start = match.index + match[ 0 ].length;
    }

    add( text.length );
    return segments;
  }
}
