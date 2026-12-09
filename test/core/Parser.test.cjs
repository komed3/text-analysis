const assert = require( 'node:assert/strict' );
const { test } = require( 'node:test' );


const { Parser } = require( '../../dist/cjs/core/Parser.js' );


test( 'Parser', async t => {
  await t.test( 'parses empty input', () => {
    assert.deepEqual( new Parser().parse( '' ), { text: '', paragraphs: [], sentences: [], words: [], graphemes: [] } );
  } );

  await t.test( 'parses paragraphs, sentences, words and graphemes', () => {
    const result = new Parser().parse( 'Hello world. Goodbye!' );

    assert.equal( result.text, 'Hello world. Goodbye!' );
    assert.equal( result.paragraphs.length, 1 );
    assert.equal( result.sentences.length, 2 );
    assert.deepEqual( result.words.map( ( { text } ) => text ), [ 'Hello', ' ', 'world', '.', ' ', 'Goodbye', '!' ] );
    assert.deepEqual( result.graphemes.map( ( { text } ) => text ).join( '' ), result.text );
  } );

  await t.test( 'preserves paragraph boundaries and line endings', () => {
    const result = new Parser().parse( 'First paragraph.\r\n\r\nSecond paragraph.' );

    assert.deepEqual( result.paragraphs.map( ( { text } ) => text ), [ 'First paragraph.', 'Second paragraph.' ] );
    assert.equal( result.paragraphs[ 1 ].start, 20 );
  } );

  await t.test( 'preserves Unicode graphemes and UTF-16 offsets', () => {
    const result = new Parser().parse( 'A😀e\u0301!' );

    assert.deepEqual(
      result.graphemes.map( ( { text, start, length } ) => [ text, start, length ] ),
      [ [ 'A', 0, 1 ], [ '😀', 1, 2 ], [ 'e\u0301', 3, 2 ], [ '!', 5, 1 ] ]
    );
  } );

  await t.test( 'supports locale options', () => {
    const result = new Parser( { options: { locale: 'de' } } ).parse( 'Hallöchen Welt.' );
    assert.deepEqual( result.words.map( ( { text } ) => text ), [ 'Hallöchen', ' ', 'Welt', '.' ] );
  } );

  await t.test( 'supports custom segmenters', () => {
    class CustomSegmenter { segment ( text ) {
      return [ { type: 'word', text, start: 0, length: text.length } ];
    } }

    const result = new Parser( { segmenters: {
      paragraph: CustomSegmenter, sentence: CustomSegmenter,
      word: CustomSegmenter, grapheme: CustomSegmenter
    } } ).parse( 'custom' );

    for ( const key of [ 'paragraphs', 'sentences', 'words', 'graphemes' ] )
      assert.deepEqual( result[ key ], [ { type: 'word', text: 'custom', start: 0, length: 6 } ] );
  } );
} );
