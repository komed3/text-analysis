const { deepEqual, strictEqual } = require( 'node:assert/strict' );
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

  await t.test( 'calculates all WSTF values', async () => {
    const expected = [ 13.3685, 12.955, 11.6901, 10.611 ];

    metrics.wstf().forEach( ( value, i ) => closeTo( value, expected[ i ] ) );
  } );

  await t.test( 'calculates Automated Readability Index', async () => {
    closeTo( metrics.ari(), 5.7975 );
  } );

  await t.test( 'calculates Coleman-Liau Index', async () => {
    closeTo( metrics.colemanLiau(), 7.68 );
  } );

  await t.test( 'calculates Gunning Fog Index', async () => {
    closeTo( metrics.gunningFog(), 18 );
  } );

  await t.test( 'calculates SMOG', async () => {
    const smog = new ReadabilityMetrics( { ...text, sentences: { count: 30 } }, syllables );
    closeTo( smog.smog(), 6.0791494911 );
  } );

  await t.test( 'returns zero for SMOG texts below 30 sentences', async () => {
    strictEqual( metrics.smog(), 0 );
  } );

  await t.test( 'returns zero values for empty input', async () => {
    const empty = new ReadabilityMetrics(
      { letters: 0, numbers: 0, sentences: { count: 0 }, longWordRatio: () => 0 },
      { count: 0, words: { count: 0 }, monosyllabicWords: () => 0, polysyllabicWords: () => 0 }
    );

    strictEqual( empty.fleschReadingEase(), 0 );
    strictEqual( empty.fleschDE(), 0 );
    strictEqual( empty.fleschKincaid(), 0 );
    strictEqual( empty.lix(), 0 );
    deepEqual( empty.wstf(), [ 0, 0, 0, 0 ] );
    strictEqual( empty.ari(), 0 );
    strictEqual( empty.colemanLiau(), 0 );
    strictEqual( empty.gunningFog(), 0 );
    strictEqual( empty.smog(), 0 );
  } );
} );
