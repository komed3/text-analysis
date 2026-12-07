import { IntlSegmenter } from './IntlSegmenter';


export default ( {
  grapheme: () => new IntlSegmenter( 'grapheme' ),
  word: () => new IntlSegmenter( 'word' ),
  sentence: () => new IntlSegmenter( 'sentence' )
} ) as const;
