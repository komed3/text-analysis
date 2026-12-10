const { deepEqual, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { Tree, TextParser } = require( '../../dist/cjs' );
const result = new TextParser( { options: { locale: 'en' } } ).parse( 'Hi!' );


test( 'Tree', async t => {
  await t.test( 'builds the tree hierarchy including syllables', async () => {
    const { type, text, children } = new Tree( result, [ { word: 'Hi', start: 0, syllables: [
      { text: 'H', start: 0, end: 1, length: 1 },
      { text: 'i', start: 1, end: 2, length: 1 }
    ], count: 2 } ] ).root;

    strictEqual( type, 'text' );
    strictEqual( text, 'Hi!' );

    const paragraph = children[ 0 ];
    const sentence = paragraph.children[ 0 ];
    const word = sentence.children[ 0 ];
    const punctuation = sentence.children[ 1 ];

    strictEqual( paragraph.type, 'paragraph' );
    strictEqual( sentence.type, 'sentence' );
    strictEqual( word.type, 'word' );
    strictEqual( punctuation.type, 'punctuation' );

    deepEqual( word.children.map( ( { type } ) => type ), [ 'syllable', 'syllable' ] );
    deepEqual( word.children.map( ( { children } ) => children[ 0 ].text ), [ 'H', 'i' ] );
  } );

  await t.test( 'builds the tree without syllables', async () => {
    const { children } = new Tree( result ).root.children[ 0 ].children[ 0 ].children[ 0 ];
    deepEqual( children.map( ( { text } ) => text ), [ 'H', 'i' ] );
  } );

  await t.test( 'creates an empty root for empty text', async () => {
    const tree = new Tree( { text: '', paragraphs: [], sentences: [], words: [], graphemes: [] } ).root;
    deepEqual( tree, { type: 'text', text: '', start: 0, end: 0, length: 0, children: [] } );
  } );
} );
