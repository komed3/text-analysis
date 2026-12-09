import type { ISegmenter, SegmenterLike, SegmenterOptions } from '../types/segmentation';
import { GraphemeSegmenter } from './GraphemeSegmenter';
import { ParagraphSegmenter } from './ParagraphSegmenter';
import { SentenceSegmenter } from './SentenceSegmenter';
import { WordSegmenter } from './WordSegmenter';


const factory = {
  paragraph: () => new ParagraphSegmenter(),
  sentence: ( options?: SegmenterOptions ) => new SentenceSegmenter( options ),
  word: ( options?: SegmenterOptions ) => new WordSegmenter( options ),
  grapheme: ( options?: SegmenterOptions ) => new GraphemeSegmenter( options )
} as const;


export { GraphemeSegmenter, ParagraphSegmenter, SentenceSegmenter, WordSegmenter };
export default factory;


export const resolveSegmenter = ( segmenter: SegmenterLike, options?: SegmenterOptions ) : ISegmenter => {
  if ( typeof segmenter === 'string' && segmenter in factory ) return factory[ segmenter ]( options );
  if ( typeof segmenter === 'function' ) return new segmenter( options );
  if ( typeof segmenter === 'object' && 'segment' in segmenter ) return segmenter;

  throw new TypeError( `Invalid segmenter: ${ JSON.stringify( segmenter ) }` );
}
