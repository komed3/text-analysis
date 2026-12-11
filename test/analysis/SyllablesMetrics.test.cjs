const { deepEqual, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { SyllablesMetrics } = require( '../../dist/cjs' );

const syllable = ( text, start = 0 ) => ( { text, start, end: start + text.length, length: text.length } );
const word = ( text, parts ) => ( { word: text, start: 0, syllables: parts, count: parts.length } );

const analyze = () => new SyllablesMetrics( [
  word( 'cat', [ syllable( 'cat' ) ] ),
  word( 'hello', [ syllable( 'hel' ), syllable( 'lo', 3 ) ] ),
  word( 'banana', [ syllable( 'ba' ), syllable( 'na', 2 ), syllable( 'na', 4 ) ] ),
  word( 'computer', [ syllable( 'com' ), syllable( 'put', 3 ), syllable( 'er', 6 ) ] )
] );
