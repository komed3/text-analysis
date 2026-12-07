import { IntlSegmenter } from './IntlSegmenter';
import { ParagraphSegmenter } from './ParagraphSegmenter';
import { SentenceSegmenter } from './SentenceSegmenter';
import { WordSegmenter } from './WordSegmenter';


export default ( {
  intl: IntlSegmenter,
  paragraph: ParagraphSegmenter,
  sentence: SentenceSegmenter,
  word: WordSegmenter
} ) as const;
