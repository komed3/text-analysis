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
}
