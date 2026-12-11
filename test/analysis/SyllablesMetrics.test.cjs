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


test( 'SyllablesMetrics', async t => {
  await t.test( 'calculates syllable metrics', async () => {
    const metrics = analyze();

    strictEqual( metrics.count, 9 );
    strictEqual( metrics.total, 22 );
    strictEqual( metrics.average, 22 / 9 );
    strictEqual( metrics.median, 2 );
    strictEqual( metrics.min, 2 );
    strictEqual( metrics.max, 3 );

    deepEqual( metrics.words, { count: 4, total: 9, average: 2.25, median: 2.5, min: 1, max: 3 } );

    strictEqual( metrics.shortestSyllable, 'lo' );
    strictEqual( metrics.longestSyllable, 'cat' );
  } );

  await t.test( 'calculates syllable length distributions', async () => {
    const metrics = analyze();

    deepEqual( metrics.syllableLengthDistribution(), { 2: 5, 3: 4 } );
    deepEqual( metrics.syllablesPerWordDistribution(), { 1: 1, 2: 1, 3: 2 } );
  } );

  await t.test( 'counts monosyllabic and polysyllabic words', async () => {
    const metrics = analyze();

    strictEqual( metrics.monosyllabicWords(), 1 );
    strictEqual( metrics.polysyllabicWords(), 2 );
    strictEqual( metrics.polysyllabicWords( 2 ), 3 );
    strictEqual( metrics.polysyllabicWords( 3 ), 2 );
  } );

  await t.test( 'returns zero values for empty input', async () => {
    const metrics = new SyllablesMetrics( [] );

    strictEqual( metrics.count, 0 );
    strictEqual( metrics.total, 0 );
    strictEqual( metrics.average, 0 );
    strictEqual( metrics.median, 0 );
    strictEqual( metrics.min, 0 );
    strictEqual( metrics.max, 0 );

    deepEqual( metrics.words, { count: 0, total: 0, average: 0, median: 0, min: 0, max: 0 } );

    strictEqual( metrics.shortestSyllable, '' );
    strictEqual( metrics.longestSyllable, '' );

    deepEqual( metrics.syllableLengthDistribution(), {} );
    deepEqual( metrics.syllablesPerWordDistribution(), {} );

    strictEqual( metrics.monosyllabicWords(), 0 );
    strictEqual( metrics.polysyllabicWords(), 0 );
  } );
} );
