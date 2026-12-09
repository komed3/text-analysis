import type { SyllabificationResult } from '../types/syllabifier';


export const createSyllabificationResult = ( word: string, boundaries: number[] ) : SyllabificationResult => {
  const positions = [ 0, ...boundaries, word.length ];
  const syllables = positions.slice( 0, -1 ).map( ( start, index ) => {
    const end = positions[ index + 1 ];

    return {
      text: word.slice( start, end ),
      start,
      length: end - start
    };
  } );

  return { word, syllables, count: syllables.length };
};
