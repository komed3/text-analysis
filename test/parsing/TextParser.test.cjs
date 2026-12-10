const { deepEqual, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { TextParser } = require( '../../dist/cjs' );
const parser = new TextParser( { options: { locale: 'en' } } );


test( 'TextParser', async t => {
  await t.test( 'parses text into all segment types', async () => {
    const input = 'Hi!', { text, paragraphs, sentences, words, graphemes } = parser.parse( input );

    strictEqual( text, input );

    deepEqual( paragraphs, [
      { type: 'paragraph', text: 'Hi!', start: 0, end: 3, length: 3 }
    ] );

    deepEqual( sentences, [
      { type: 'sentence', text: 'Hi!', start: 0, end: 3, length: 3 }
    ] );

    deepEqual( words, [
      { type: 'word', text: 'Hi', start: 0, end: 2, length: 2, wordLike: true },
      { type: 'punctuation', text: '!', start: 2, end: 3, length: 1, wordLike: false }
    ] );

    deepEqual( graphemes, [
      { type: 'word', text: 'H', start: 0, end: 1, length: 1 },
      { type: 'word', text: 'i', start: 1, end: 2, length: 1 },
      { type: 'punctuation', text: '!', start: 2, end: 3, length: 1 }
    ] );
  } );

  await t.test( 'returns empty segments for empty text', async () => {
    deepEqual( parser.parse( '' ), { text: '', paragraphs: [], sentences: [], words: [], graphemes: [] } );
  } );
} );
