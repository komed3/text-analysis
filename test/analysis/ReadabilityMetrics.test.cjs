const { strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const closeTo = ( actual, expected ) => strictEqual( Math.abs( actual - expected ) < 1e-10, true );


const { ReadabilityMetrics } = require( '../../dist/cjs' );
const text = { letters: 100, numbers: 5, sentences: { count: 4 }, longWordRatio: min => min === 7 ? 0.3 : 0.5 };
const syllables = { count: 150, words: { count: 20 }, monosyllabicWords: () => 5, polysyllabicWords: () => 8 };
const metrics = new ReadabilityMetrics( text, syllables );


test( 'ReadabilityMetrics', async t => {
  await t.test( 'calculates Flesch Reading Ease', async () => {
    closeTo( metrics.fleschReadingEase(), -432.74 );
  } );

  await t.test( 'calculates German Flesch', async () => {
    closeTo( metrics.fleschDE(), -263.75 );
  } );

  await t.test( 'calculates Flesch-Kincaid Grade Level', async () => {
    closeTo( metrics.fleschKincaid(), 74.86 );
  } );

  await t.test( 'calculates LIX', async () => {
    closeTo( metrics.lix(), 35 );
  } );
} );
