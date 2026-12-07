import type { Granularity } from '../types/segmenter';


export class IntlSegmenterCache {
  private static cache = new Map < string, Intl.Segmenter >();
  private static readonly limit = 100;
}
