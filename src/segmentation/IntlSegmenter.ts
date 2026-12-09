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

  protected getType ( item: Intl.SegmentData ) : SegmentType {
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
