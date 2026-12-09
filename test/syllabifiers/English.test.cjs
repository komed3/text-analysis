const assert = require( 'node:assert/strict' );
const { test } = require( 'node:test' );


const { English } = require( '../../dist/cjs/syllabifiers/English.js' );
const syllabifier = new English();


test( 'English syllabification', async t => {
  await t.test( 'splits words into syllables', () => {
    const { syllables, count } = syllabifier.syllabify( 'rabbit' );

    assert.deepEqual( syllables.map( ( { text } ) => text ), [ 'rab', 'bit' ] );
    assert.equal( count, 2 );
  } );

  await t.test( 'splits words with multiple syllables', () => {
    const { syllables, count } = syllabifier.syllabify( 'banana' );

    assert.deepEqual( syllables.map( ( { text } ) => text ), [ 'ba', 'na', 'na' ] );
    assert.equal( count, 3 );
  } );
} );
