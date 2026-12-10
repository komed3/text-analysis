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
} );
