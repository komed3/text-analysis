const assert = require( 'node:assert/strict' );
const { test } = require( 'node:test' );


const { English } = require( '../../dist/cjs/syllabifiers/English.js' );
const syllabifier = new English();


test( 'English syllabification', async t => {
  await t.test( 'splits words into syllables', () => {
    const result = syllabifier.syllabify( 'rabbit' );

    assert.deepEqual( result.syllables.map( ( { text } ) => text ), [ 'rab', 'bit' ] );
    assert.equal( result.count, 2 );
  } );

  await t.test( 'splits words with multiple syllables', () => {
    const result = syllabifier.syllabify( 'banana' );

    assert.deepEqual( result.syllables.map( ( { text } ) => text ), [ 'ba', 'na', 'na' ] );
    assert.equal( result.count, 3 );
  } );
} );
