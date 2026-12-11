const { deepEqual, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { Probe, probe, factory } = require( '../dist/cjs' );
const input = 'Hi!\n\nHi!', options = { parser: { options: { locale: 'en' } } };


test( 'Probe', async t => {
  await t.test( 'parses text and exposes syllables', async () => {
    const { text, result, syllables } = new Probe( input, options );

    strictEqual( text, input );
    strictEqual( result.text, input );
    strictEqual( result.paragraphs.length, 2 );
    strictEqual( result.sentences.length, 3 );
    strictEqual( result.words.length, 6 );

    deepEqual( syllables.map( ( { word, count } ) => [ word, count ] ), [ [ 'Hi', 1 ], [ 'Hi', 1 ] ] );
  } );

  await t.test( 'exposes text and syllable metrics', async () => {
    const { stats: { text, syllables } } = new Probe( input, options );

    strictEqual( text.words.count, 2 );
    strictEqual( text.sentences.count, 2 );
    strictEqual( text.paragraphs.count, 2 );

    strictEqual( syllables.count, 2 );
    strictEqual( syllables.words.count, 2 );
  } );

  await t.test( 'exposes readability metrics', async () => {
    const { readability } = new Probe( input, options );

    strictEqual( typeof readability.fleschReadingEase, 'function' );
    strictEqual( typeof readability.lix, 'function' );
    strictEqual( typeof readability.smog, 'function' );
  } );

  await t.test( 'builds a tree including syllables', async () => {
    const { type, children } = new Probe( input, options ).tree();
    const paragraph = children[ 0 ];
    const sentence = paragraph.children[ 0 ];
    const word = sentence.children[ 0 ];
    const syllable = word.children[ 0 ];

    strictEqual( type, 'text' );
    strictEqual( paragraph.type, 'paragraph' );
    strictEqual( sentence.type, 'sentence' );
    strictEqual( word.type, 'word' );
    strictEqual( syllable.type, 'syllable' );
    strictEqual( syllable.text, 'Hi' );
  } );

  await t.test( 'calculates reading duration', async () => {
    const result = new Probe( input, options );

    strictEqual( result.duration(), 0.6 );
    strictEqual( result.duration( { wordsPerMinute: 120, sentencePause: 2, paragraphPause: 3 } ), 6 );
  } );

  await t.test( 'supports the probe factory function', async () => {
    strictEqual( probe( input, options ).text, input );
    strictEqual( factory( options )( input ).text, input );
  } );

  await t.test( 'supports empty input', async () => {
    const result = new Probe( '', options );

    deepEqual( result.result, { text: '', paragraphs: [], sentences: [], words: [], graphemes: [] } );
    deepEqual( result.tree(), { type: 'text', text: '', start: 0, end: 0, length: 0, children: [] } );

    strictEqual( result.syllables.length, 0 );
    strictEqual( result.stats.text.words.count, 0 );
    strictEqual( result.stats.syllables.count, 0 );
    strictEqual( result.duration(), 0 );
  } );
} );
