import type { ISegmenter } from './segmenter';


export interface ParserOptions {
  locale?: string | string[];
  paragraphs?: ISegmenter;
  sentences?: ISegmenter;
  words?: ISegmenter;
  graphemes?: ISegmenter;
}
