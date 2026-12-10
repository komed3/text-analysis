const { deepEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { EnglishSyllabifier } = require( '../../dist/cjs' );
const syllabifier = new EnglishSyllabifier();


test( 'EnglishSyllabifier', async t => {
  await t.test( 'syllabifies common English words', async () => {
    deepEqual( syllabifier.syllabify( 'hello' ).syllables.map( ( { text } ) => text ), [ 'hel', 'lo' ] );
    deepEqual( syllabifier.syllabify( 'banana' ).syllables.map( ( { text } ) => text ), [ 'ba', 'na', 'na' ] );
    deepEqual( syllabifier.syllabify( 'computer' ).syllables.map( ( { text } ) => text ), [ 'com', 'pu', 'ter' ] );
    deepEqual( syllabifier.syllabify( 'happy' ).syllables.map( ( { text } ) => text ), [ 'hap', 'py' ] );
  } );

  await t.test( 'recognizes vowel combinations', async () => {
    deepEqual( syllabifier.syllabify( 'beautiful' ).syllables.map( ( { text } ) => text ), [ 'beau', 'ti', 'ful' ] );
    deepEqual( syllabifier.syllabify( 'teacher' ).syllables.map( ( { text } ) => text ), [ 'tea', 'cher' ] );
  } );

  await t.test( 'handles silent e', async () => {
    deepEqual( syllabifier.syllabify( 'make' ).syllables.map( ( { text } ) => text ), [ 'make' ] );
    deepEqual( syllabifier.syllabify( 'fire' ).syllables.map( ( { text } ) => text ), [ 'fire' ] );
    deepEqual( syllabifier.syllabify( 'table' ).syllables.map( ( { text } ) => text ), [ 'ta', 'ble' ] );
  } );

  await t.test( 'returns no syllables for empty text', async () => {
    deepEqual( syllabifier.syllabify( '' ), { word: '', start: 0, syllables: [], count: 0 } );
  } );
} );
