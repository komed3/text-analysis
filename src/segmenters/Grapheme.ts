import type { ISegmenter, SegmenterOptions } from '../types/segmenter';
import { IntlSegmenter } from './Intl';


export class Grapheme extends IntlSegmenter implements ISegmenter {
  public constructor ( options?: SegmenterOptions ) {
    super( 'grapheme', ( { segment } ) => {
      if ( /^\s+$/u.test( segment ) ) return 'whitespace';
      if ( /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test( segment ) ) return 'emoji';
      if ( /^\p{N}+$/u.test( segment ) ) return 'number';
      if ( /^\p{P}+$/u.test( segment ) ) return 'punctuation';
      if ( /^\p{S}+$/u.test( segment ) ) return 'symbol';
      if ( /^[\p{L}\p{M}]+$/u.test( segment ) ) return 'word';

      return 'other';
    }, options );
  }
}
