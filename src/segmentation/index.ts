import type { ISegmenter, SegmenterLike, SegmenterOptions } from '../types/segmentation';
import { GraphemeSegmenter } from './GraphemeSegmenter';
import { ParagraphSegmenter } from './ParagraphSegmenter';
import { SentenceSegmenter } from './SentenceSegmenter';
import { WordSegmenter } from './WordSegmenter';


export default ( {
  paragraph: () => new ParagraphSegmenter(),
  sentence: ( options?: SegmenterOptions ) => new SentenceSegmenter( options ),
  word: ( options?: SegmenterOptions ) => new WordSegmenter( options ),
  grapheme: ( options?: SegmenterOptions ) => new GraphemeSegmenter( options )
} ) as const;


export const resolveSegmenter = ( segmenter: SegmenterLike, options?: SegmenterOptions ) : ISegmenter => {
  if ( typeof segmenter === 'function' ) return new segmenter( options );
  if ( typeof segmenter === 'object' && 'segment' in segmenter ) return segmenter;

  if ( segmenter === 'paragraph' ) return new ParagraphSegmenter();
  if ( segmenter === 'sentence' ) return new SentenceSegmenter( options );
  if ( segmenter === 'word' ) return new WordSegmenter( options );
  if ( segmenter === 'grapheme' ) return new GraphemeSegmenter( options );

  throw new TypeError( `Invalid segmenter: ${ JSON.stringify( segmenter ) }` );
}
