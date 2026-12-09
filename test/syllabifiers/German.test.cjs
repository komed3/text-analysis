const assert = require( 'node:assert/strict' );
const { test } = require( 'node:test' );


const { German } = require( '../../dist/cjs/syllabifiers/German.js' );
const syllabifier = new German();


test( 'German syllabification', async t => {
  await t.test( 'splits words with consonant clusters', () => {
    assert.deepEqual( syllabifier.syllabify( 'Wasser' ).syllables.map( ( { text } ) => text ), [ 'Was', 'ser' ] );
    assert.deepEqual( syllabifier.syllabify( 'Tasche' ).syllables.map( ( { text } ) => text ), [ 'Ta', 'sche' ] );
  } );

  await t.test( 'handles umlauts and returns UTF-16 offsets', () => {
    const { syllables, count } = syllabifier.syllabify( 'Bäume' );

    assert.deepEqual( syllables, [ { text: 'Bäu', start: 0, length: 3 }, { text: 'me', start: 3, length: 2 } ] );
    assert.equal( count, 2 );
  } );
} );
