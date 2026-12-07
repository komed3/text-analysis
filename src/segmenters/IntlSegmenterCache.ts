import type { Granularity } from '../types/segmenter';


export class IntlSegmenterCache {
  private static cache = new Map< string, Intl.Segmenter >();
  private static readonly limit = 100;

  public static get ( locale : string | string[] | undefined, granularity : Granularity ) : Intl.Segmenter {
    const locales = Intl.getCanonicalLocales( locale ?? Intl.DateTimeFormat().resolvedOptions().locale );
    const key = `${ JSON.stringify( locales ) }:${ granularity }`, cached = this.cache.get( key );

    if ( cached ) {
      this.cache.delete( key );
      this.cache.set( key, cached );

      return cached;
    }

    const segmenter = new Intl.Segmenter( locales, { granularity } );
    this.cache.set( key, segmenter );

    if ( this.cache.size > this.limit ) {
      const oldest = this.cache.keys().next().value;
      if ( oldest !== undefined ) this.cache.delete( oldest );
    }

    return segmenter;
  }

  public static clear () : void {
    this.cache.clear();
  }

  public static get size () : number {
    return this.cache.size;
  }
}
