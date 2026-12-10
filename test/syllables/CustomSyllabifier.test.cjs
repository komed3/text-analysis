const { deepEqual, ok, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { resolveSyllabifier } = require( '../../dist/cjs' );

class CustomSyllabifier {
  syllabify ( word ) {
    const syllables = word ? [ { text: word, start: 0, end: word.length, length: word.length } ] : [];
    return { word, start: 0, syllables, count: syllables.length };
  }

  each () { return [] }
}


test( 'CustomSyllabifier', async t => {
  await t.test( 'resolves a custom syllabifier class', async () => {
    const syllabifier = resolveSyllabifier( CustomSyllabifier );

    ok( syllabifier instanceof CustomSyllabifier );
    deepEqual( syllabifier.syllabify( 'custom' ), {
      word: 'custom', start: 0, syllables: [ { text: 'custom', start: 0, end: 6, length: 6 } ], count: 1
    } );
  } );

  await t.test( 'returns a custom syllabifier instance unchanged', async () => {
    const syllabifier = new CustomSyllabifier();
    strictEqual( resolveSyllabifier( syllabifier ), syllabifier );
  } );
} );
