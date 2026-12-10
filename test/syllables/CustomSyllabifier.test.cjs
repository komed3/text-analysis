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