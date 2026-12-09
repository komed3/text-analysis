const assert = require( 'node:assert/strict' );
const { test } = require( 'node:test' );


const { German } = require( '../../dist/cjs/syllabifiers/German.js' );
const syllabifier = new German();


test( 'German syllabification', async t => {
  await t.test( 'splits words with consonant clusters', () => {
    assert.deepEqual( syllabifier.syllabify( 'Wasser' ).syllables.map( ( { text } ) => text ), [ 'Was', 'ser' ] );
    assert.deepEqual( syllabifier.syllabify( 'Tasche' ).syllables.map( ( { text } ) => text ), [ 'Ta', 'sche' ] );
  } );
} );
