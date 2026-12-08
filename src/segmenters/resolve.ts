import type { ISegmenter, SegmenterLike, SegmenterOptions } from '../types/segmenter';
import { Grapheme } from './Grapheme';
import { Paragraph } from './Paragraph';
import { Sentence } from './Sentence';
import { Word } from './Word';


export const resolveSegmenter = ( segmenter: SegmenterLike, options?: SegmenterOptions ) : ISegmenter => {
  if ( typeof segmenter === 'function' ) return new segmenter( options );
  if ( typeof segmenter === 'object' && 'segment' in segmenter ) return segmenter;

  if ( segmenter === 'paragraph' ) return new Paragraph();
  if ( segmenter === 'sentence' ) return new Sentence( options );
  if ( segmenter === 'word' ) return new Word( options );
  if ( segmenter === 'grapheme' ) return new Grapheme( options );

  throw new TypeError( `Invalid segmenter: ${ segmenter }` );
};
