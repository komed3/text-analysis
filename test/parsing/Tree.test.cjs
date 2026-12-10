const { deepEqual, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { Tree, TextParser, EnglishSyllabifier } = require( '../../dist/cjs' );
const result = new TextParser( { options: { locale: 'en' } } ).parse( 'Hi!' );
const syllables = new EnglishSyllabifier().each( result.words );


test( 'Tree', async t => {
  await t.test( 'builds the tree hierarchy including syllables', async () => {
    const { type, children } = new Tree( result, syllables ).root;
    const paragraph = children[ 0 ], sentence = paragraph.children[ 0 ];
    const word = sentence.children[ 0 ], syllable = word.children[ 0 ];

    strictEqual( type, 'text' );
    strictEqual( paragraph.type, 'paragraph' );
    strictEqual( sentence.type, 'sentence' );
    strictEqual( word.type, 'word' );
    strictEqual( syllable.type, 'syllable' );
    strictEqual( syllable.text, 'Hi' );

    deepEqual( syllable.children.map( ( { text } ) => text ), [ 'H', 'i' ] );
    strictEqual( sentence.children[ 1 ].type, 'punctuation' );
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
