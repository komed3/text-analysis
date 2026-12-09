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
} );
