const { deepEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { GermanSyllabifier } = require( '../../dist/cjs' );
const syllabifier = new GermanSyllabifier();


test( 'GermanSyllabifier', async t => {
  await t.test( 'syllabifies common German words', async () => {
    deepEqual( syllabifier.syllabify( 'Banane' ).syllables.map( ( { text } ) => text ), [ 'Ba', 'na', 'ne' ] );
    deepEqual( syllabifier.syllabify( 'Silbe' ).syllables.map( ( { text } ) => text ), [ 'Sil', 'be' ] );
    deepEqual( syllabifier.syllabify( 'Mutter' ).syllables.map( ( { text } ) => text ), [ 'Mut', 'ter' ] );
    deepEqual( syllabifier.syllabify( 'Schokolade' ).syllables.map( ( { text } ) => text ), [ 'Scho', 'ko', 'la', 'de' ] );
  } );

  await t.test( 'recognizes German vowel combinations', async () => {
    deepEqual( syllabifier.syllabify( 'Bäume' ).syllables.map( ( { text } ) => text ), [ 'Bäu', 'me' ] );
    deepEqual( syllabifier.syllabify( 'Zeitung' ).syllables.map( ( { text } ) => text ), [ 'Zei', 'tung' ] );
    deepEqual( syllabifier.syllabify( 'Freund' ).syllables.map( ( { text } ) => text ), [ 'Freund' ] );
  } );

  await t.test( 'recognizes German consonant clusters', async () => {
    deepEqual( syllabifier.syllabify( 'Mädchen' ).syllables.map( ( { text } ) => text ), [ 'Mäd', 'chen' ] );
    deepEqual( syllabifier.syllabify( 'Wasser' ).syllables.map( ( { text } ) => text ), [ 'Was', 'ser' ] );
  } );

  await t.test( 'returns no syllables for empty text', async () => {
    deepEqual( syllabifier.syllabify( '' ), { word: '', start: 0, syllables: [], count: 0 } );
  } );

  await t.test( 'separates adjacent vowel nuclei', async () => {
    deepEqual( syllabifier.syllabify( 'Theater' ).syllables.map( ( { text } ) => text ), [ 'The', 'a', 'ter' ] );
  } );

  await t.test( 'iterates over words and numbers with absolute offsets', async () => {
    deepEqual( [ ...syllabifier.each( [
      { type: 'word', text: 'Banane', start: 3, end: 9, length: 6 },
      { type: 'number', text: '123', start: 10, end: 13, length: 3 }
    ] ) ], [ { word: 'Banane', start: 3, syllables: [
      { text: 'Ba', start: 0, end: 2, length: 2 },
      { text: 'na', start: 2, end: 4, length: 2 },
      { text: 'ne', start: 4, end: 6, length: 2 }
    ], count: 3 }, { word: '123', start: 10, syllables: [
      { text: '123', start: 0, end: 3, length: 3 }
    ], count: 1 } ] );
  } );
} );
