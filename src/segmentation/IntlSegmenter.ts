import type { ISegmenter, Segment, SegmenterOptions, SegmentType } from '../types/segments';


const WHITESPACE = /^\p{White_Space}+$/u;
const EMOJI = /(?:\p{Emoji_Presentation}|\p{Regional_Indicator}|\p{Emoji_Modifier}|\uFE0F|\u20E3)/u;
const FORMAT = /^\p{Cf}+$/u;
const CONTROL = /^\p{Cc}+$/u;
const NUMBER = /^[+-]?\p{N}+(?:[.,]\p{N}+)*(?:[eE][+-]?\p{N}+)?$/u;
const PUNCTUATION = /^\p{P}+$/u;
const SYMBOL = /^\p{S}+$/u;
const WORD = /^[\p{L}\p{M}]+$/u;
const MARK = /^\p{M}+$/u;
const PRIVATE = /^\p{Co}+$/u;
const SURROGATE = /^\p{Cs}+$/u;
const UNASSIGNED = /^\p{Cn}+$/u;


export class IntlSegmenter implements ISegmenter {
  private readonly segmenter: Intl.Segmenter;

  protected getType ( { segment, isWordLike }: Intl.SegmentData ) : SegmentType {
    if ( isWordLike ) return NUMBER.test( segment ) ? 'number' : 'word';

    if ( WHITESPACE.test( segment ) ) return 'whitespace';
    if ( EMOJI.test( segment ) ) return 'emoji';
    if ( FORMAT.test( segment ) ) return 'format';
    if ( CONTROL.test( segment ) ) return 'control';
    if ( NUMBER.test( segment ) ) return 'number';
    if ( PUNCTUATION.test( segment ) ) return 'punctuation';
    if ( SYMBOL.test( segment ) ) return 'symbol';
    if ( WORD.test( segment ) ) return 'word';
    if ( MARK.test( segment ) ) return 'mark';
    if ( PRIVATE.test( segment ) ) return 'private';
    if ( SURROGATE.test( segment ) ) return 'surrogate';
    if ( UNASSIGNED.test( segment ) ) return 'unassigned';

    return 'other';
  }

  public constructor ( granularity: Intl.SegmenterOptions[ 'granularity' ], { locale }: SegmenterOptions = {} ) {
    this.segmenter = new Intl.Segmenter( locale, { granularity } );
  }

  public segment ( text: string ) : readonly Segment[] {
    const segments: Segment[] = [];

    for ( const item of this.segmenter.segment( text ) ) {
      const length = item.segment.length;

      segments.push( {
        type: this.getType( item ), text: item.segment, start: item.index, end: item.index + length, length,
        ...( item.isWordLike !== undefined ? { wordLike: item.isWordLike } : {} )
      } );
    }

    return segments;
  }
}
