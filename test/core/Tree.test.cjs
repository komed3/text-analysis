const assert = require( 'node:assert/strict' );
const { test } = require( 'node:test' );


const { Parser } = require( '../../dist/cjs/core/Parser.js' );
const { Tree } = require( '../../dist/cjs/core/Tree.js' );


test( 'Tree', async t => {
  await t.test( 'creates an empty root for empty input', () => {
    const tree = new Tree( new Parser().parse( '' ) );
    assert.deepEqual( tree.root, { type: 'text', text: '', start: 0, length: 0, children: [] } );
  } );

  await t.test( 'builds the paragraph, sentence, word and grapheme hierarchy', () => {
    const tree = new Tree( new Parser().parse( 'First sentence. Second sentence.' ) );
    const paragraph = tree.root.children[ 0 ], sentence = paragraph.children[ 0 ], word = sentence.children[ 0 ];

    assert.equal( tree.root.type, 'text' );
    assert.deepEqual( tree.root.children.map( ( { type } ) => type ), [ 'paragraph' ] );
    assert.deepEqual( paragraph.children.map( ( { text} ) => text ), [ 'First sentence. ', 'Second sentence.' ] );
    assert.deepEqual( sentence.children.map( ( { text} ) => text ), [ 'First', ' ', 'sentence', '.', ' ' ] );
    assert.equal( word.type, 'word' );
    assert.equal( word.wordLike, true );
    assert.deepEqual( word.children.map( ( { text} ) => text ), [ 'F', 'i', 'r', 's', 't' ] );
  } );

  await t.test( 'sorts sibling nodes by their source position', () => {
    const tree = new Tree( {
      text: 'abcdef',
      paragraphs: [ { type: 'paragraph', text: 'abcdef', start: 0, length: 6 } ],
      sentences: [
        { type: 'sentence', text: 'def', start: 3, length: 3 },
        { type: 'sentence', text: 'abc', start: 0, length: 3 }
      ],
      words: [],
      graphemes: []
    } );

    assert.deepEqual( tree.root.children[ 0 ].children.map( ( { text } ) => text ), [ 'abc', 'def' ] );
  } );

  await t.test( 'preserves Unicode graphemes and UTF-16 offsets', () => {
    const tree = new Tree( new Parser().parse( 'A😀e\u0301!' ) );
    const sentence = tree.root.children[ 0 ].children[ 0 ];

    assert.deepEqual(
      sentence.children.map( node => node.children.map( ( { text, start, length } ) => [ text, start, length ] ) ),
      [ [ [ 'A', 0, 1 ] ], [ [ '😀', 1, 2 ] ], [ [ 'e\u0301', 3, 2 ] ], [ [ '!', 5, 1 ] ] ]
    );
  } );
} );
