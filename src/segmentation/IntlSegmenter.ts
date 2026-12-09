import type { ISegmenter, Segment, SegmenterOptions, SegmentType } from '../types/segmentation';


const whitespace = /^\p{White_Space}+$/u;
const emoji = /(?:\p{Emoji_Presentation}|\p{Regional_Indicator}|\p{Emoji_Modifier}|\uFE0F|\u20E3)/u;
const format = /^\p{Cf}+$/u;
const control = /^\p{Cc}+$/u;
const number = /^\p{N}+$/u;
const punctuation = /^\p{P}+$/u;
const symbol = /^\p{S}+$/u;
const word = /^[\p{L}\p{M}]+$/u;
const mark = /^\p{M}+$/u;
const privateUse = /^\p{Co}+$/u;
const surrogate = /^\p{Cs}+$/u;
const unassigned = /^\p{Cn}+$/u;


export class IntlSegmenter implements ISegmenter {
  private readonly segmenter: Intl.Segmenter;

  protected getType ( { segment, isWordLike }: Intl.SegmentData ) : SegmentType {
    if ( isWordLike ) return number.test( segment ) ? 'number' : 'word';

    if ( whitespace.test( segment ) ) return 'whitespace';
    if ( emoji.test( segment ) ) return 'emoji';
    if ( format.test( segment ) ) return 'format';
    if ( control.test( segment ) ) return 'control';
    if ( number.test( segment ) ) return 'number';
    if ( punctuation.test( segment ) ) return 'punctuation';
    if ( symbol.test( segment ) ) return 'symbol';
    if ( word.test( segment ) ) return 'word';
    if ( mark.test( segment ) ) return 'mark';
    if ( privateUse.test( segment ) ) return 'private';
    if ( surrogate.test( segment ) ) return 'surrogate';
    if ( unassigned.test( segment ) ) return 'unassigned';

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
