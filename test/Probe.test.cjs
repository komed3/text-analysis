const { deepEqual, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { Probe, probe, factory } = require( '../dist/cjs' );
const input = 'Hi!\n\nHi!', options = { parser: { options: { locale: 'en' } } };


test( 'Probe', async t => {
  await t.test( 'parses text and exposes syllables', async () => {
    const { text, result, syllables } = new Probe( input, options );

    strictEqual( text, input );
    strictEqual( result.text, input );
    strictEqual( result.paragraphs.length, 2 );
    strictEqual( result.sentences.length, 3 );
    strictEqual( result.words.length, 6 );

    deepEqual( syllables.map( ( { word, count } ) => [ word, count ] ), [ [ 'Hi', 1 ], [ 'Hi', 1 ] ] );
  } );
} );
