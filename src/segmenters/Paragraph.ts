import type { Segment } from '../types/segment';
import type { ISegmenter } from '../types/segmenter';


const delimiter = /(?:\r\n|[\n\r\u2028\u2029])(?:[^\S\r\n\u2028\u2029]*(?:\r\n|[\n\r\u2028\u2029]))+/gu;


export class Paragraph implements ISegmenter {
  public segment ( text: string ) : readonly Segment[] {
    const segments: Segment[] = [];
    let start = 0;

    const add = ( end: number ) => {
      if ( end <= start ) return;

      const value = text.slice( start, end );
      segments.push( { type: 'paragraph', text: value, start, length: value.length } );
    };

    for ( const match of text.matchAll( delimiter ) ) {
      add( match.index );
      start = match.index + match[ 0 ].length;
    }

    add( text.length );
    return segments;
  }
}
