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

  await t.test( 'iterates over words and numbers with absolute offsets', async () => {
    deepEqual( [ ...syllabifier.each( [
      { type: 'word', text: 'banana', start: 4, end: 10, length: 6 },
      { type: 'whitespace', text: ' ', start: 10, end: 11, length: 1 },
      { type: 'number', text: '42', start: 11, end: 13, length: 2 }
    ] ) ], [
      {
        word: 'banana',
        start: 4,
        syllables: [
          { text: 'ba', start: 0, end: 2, length: 2 },
          { text: 'na', start: 2, end: 4, length: 2 },
          { text: 'na', start: 4, end: 6, length: 2 }
        ],
        count: 3
      },
      {
        word: '42',
        start: 11,
        syllables: [
          { text: '42', start: 0, end: 2, length: 2 }
        ],
        count: 1
      }
    ] );
  } );
} );
