const { deepEqual, ok, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { resolveSegmenter, TextParser } = require( '../../dist/cjs' );
class CustomSegmenter { segment ( text ) { return text ? [ {
  type: 'other', text, start: 0, end: text.length, length: text.length
} ] : [] } }


test( 'CustomSegmenter', async t => {
  await t.test( 'resolves a custom segmenter class and uses it in TextParser', async () => {
    const segmenter = resolveSegmenter( CustomSegmenter );

    ok( segmenter instanceof CustomSegmenter );
    deepEqual( new TextParser( { segmenters: { word: CustomSegmenter } } ).parse( 'custom text' ).words, [
      { type: 'other', text: 'custom text', start: 0, end: 11, length: 11 }
    ] );
  } );

  await t.test( 'returns a custom segmenter instance unchanged', async () => {
    const segmenter = new CustomSegmenter();
    strictEqual( resolveSegmenter( segmenter ), segmenter );
  } );
} );
