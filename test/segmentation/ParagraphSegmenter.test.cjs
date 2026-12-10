const { deepEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { ParagraphSegmenter } = require( '../../dist/cjs' );
const segmenter = new ParagraphSegmenter();


test( 'ParagraphSegmenter', async t => {
  await t.test( 'splits on blank lines and preserves single line breaks', async () => {
    deepEqual( segmenter.segment( 'First line.\nSecond line.\n\nThird.\r\n\r\nFourth.' ), [
      { type: 'paragraph', text: 'First line.\nSecond line.', start: 0, end: 24, length: 24 },
      { type: 'paragraph', text: 'Third.', start: 26, end: 32, length: 6 },
      { type: 'paragraph', text: 'Fourth.', start: 36, end: 43, length: 7 }
    ] );
  } );

  await t.test( 'ignores leading and trailing blank lines', async () => {
    deepEqual( segmenter.segment( '\n\nFirst\n\n\nSecond\n\n' ), [
      { type: 'paragraph', text: 'First', start: 2, end: 7, length: 5 },
      { type: 'paragraph', text: 'Second', start: 10, end: 16, length: 6 }
    ] );
  } );

  await t.test( 'supports Unicode line separators', async () => {
    deepEqual( segmenter.segment( 'One\u2028\u2028Two' ), [
      { type: 'paragraph', text: 'One', start: 0, end: 3, length: 3 },
      { type: 'paragraph', text: 'Two', start: 5, end: 8, length: 3 }
    ] );
  } );

  await t.test( 'returns no segments for empty text', async () => {
    deepEqual( segmenter.segment( '' ), [] );
  } );
} );
