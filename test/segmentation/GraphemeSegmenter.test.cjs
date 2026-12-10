const assert = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { GraphemeSegmenter } = require( '../../dist/cjs' );
const segmenter = new GraphemeSegmenter( { locale: 'en' } );


test( 'GraphemeSegmenter', async t => {
  await t.test( 'segments Unicode grapheme clusters', async () => {
    assert.deepEqual( segmenter.segment( 'A e\u0301 😀 🇩🇪 👩‍💻' ), [
      { type: 'word', text: 'A', start: 0, end: 1, length: 1 },
      { type: 'whitespace', text: ' ', start: 1, end: 2, length: 1 },
      { type: 'word', text: 'e\u0301', start: 2, end: 4, length: 2 },
      { type: 'whitespace', text: ' ', start: 4, end: 5, length: 1 },
      { type: 'emoji', text: '😀', start: 5, end: 7, length: 2 },
      { type: 'whitespace', text: ' ', start: 7, end: 8, length: 1 },
      { type: 'emoji', text: '🇩🇪', start: 8, end: 12, length: 4 },
      { type: 'whitespace', text: ' ', start: 12, end: 13, length: 1 },
      { type: 'emoji', text: '👩‍💻', start: 13, end: 18, length: 5 }
    ] );
  } );

  await t.test( 'returns no segments for empty text', async () => {
    assert.deepEqual( segmenter.segment( '' ), [] );
  } );
} );
