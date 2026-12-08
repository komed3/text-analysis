import type { ISegmenter, SegmenterOptions } from '../types/segmenter';
import { IntlSegmenter } from './Intl';


export class Word extends IntlSegmenter implements ISegmenter {
  public constructor ( options?: SegmenterOptions ) {
    super( 'word', ( { segment, isWordLike } ) => {
      if ( isWordLike ) return /^\p{N}+$/u.test( segment ) ? 'number' : 'word';
      if ( /^\s+$/u.test( segment ) ) return 'whitespace';
      if ( /^\p{P}+$/u.test( segment ) ) return 'punctuation';
      if ( /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test( segment ) ) return 'emoji';
      if ( /^\p{S}+$/u.test( segment ) ) return 'symbol';

      return 'other';
    }, options );
  }
}
