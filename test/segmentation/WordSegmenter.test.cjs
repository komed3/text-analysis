const { deepEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { WordSegmenter } = require( '../../dist/cjs' );
const segmenter = new WordSegmenter( { locale: 'en' } );


test( 'WordSegmenter', async t => {
  await t.test( 'classifies words, numbers, punctuation and whitespace', async () => {
    deepEqual( segmenter.segment( "Hello, world! 42 100,000.5 don't" ), [
      { type: 'word', text: 'Hello', start: 0, end: 5, length: 5, wordLike: true },
      { type: 'punctuation', text: ',', start: 5, end: 6, length: 1, wordLike: false },
      { type: 'whitespace', text: ' ', start: 6, end: 7, length: 1, wordLike: false },
      { type: 'word', text: 'world', start: 7, end: 12, length: 5, wordLike: true },
      { type: 'punctuation', text: '!', start: 12, end: 13, length: 1, wordLike: false },
      { type: 'whitespace', text: ' ', start: 13, end: 14, length: 1, wordLike: false },
      { type: 'number', text: '42', start: 14, end: 16, length: 2, wordLike: true },
      { type: 'whitespace', text: ' ', start: 16, end: 17, length: 1, wordLike: false },
      { type: 'number', text: '100,000.5', start: 17, end: 26, length: 9, wordLike: true },
      { type: 'whitespace', text: ' ', start: 26, end: 27, length: 1, wordLike: false },
      { type: 'word', text: "don't", start: 27, end: 32, length: 5, wordLike: true }
    ] );
  } );

  await t.test( 'recognizes locale-specific numeric notation', async () => {
    deepEqual( new WordSegmenter( { locale: 'de' } ).segment( '1.234,5' ), [
      { type: 'number', text: '1.234,5', start: 0, end: 7, length: 7, wordLike: true }
    ] );
  } );

  await t.test( 'returns no segments for empty text', async () => {
    deepEqual( segmenter.segment( '' ), [] );
  } );
} );
