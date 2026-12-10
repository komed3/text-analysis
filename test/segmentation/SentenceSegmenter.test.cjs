const { deepEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { SentenceSegmenter } = require( '../../dist/cjs' );
const segmenter = new SentenceSegmenter( { locale: 'en' } );


test( 'SentenceSegmenter', async t => {
  await t.test( 'splits sentences and retains following whitespace', async () => {
    deepEqual( segmenter.segment( 'Hello world. Goodbye! Is this working? Yes…' ), [
      { type: 'sentence', text: 'Hello world. ', start: 0, end: 13, length: 13 },
      { type: 'sentence', text: 'Goodbye! ', start: 13, end: 22, length: 9 },
      { type: 'sentence', text: 'Is this working? ', start: 22, end: 39, length: 17 },
      { type: 'sentence', text: 'Yes…', start: 39, end: 43, length: 4 }
    ] );
  } );

  await t.test( 'returns no segments for empty text', async () => {
    deepEqual( segmenter.segment( '' ), [] );
  } );
} );
