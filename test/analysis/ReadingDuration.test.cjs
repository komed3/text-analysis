const { strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { ReadingDuration } = require( '../../dist/cjs' );
const text = { words: { count: 400 }, sentences: { count: 20 }, paragraphs: { count: 4 } };


test( 'ReadingDuration', async t => {
  await t.test( 'calculates duration with default options', async () => {
    strictEqual( new ReadingDuration( text ).calculate(), 120 );
  } );

  await t.test( 'uses custom words per minute', async () => {
    strictEqual( new ReadingDuration( text ).calculate( { wordsPerMinute: 100 } ), 240 );
  } );

  await t.test( 'adds sentence and paragraph pauses', async () => {
    strictEqual( new ReadingDuration( text ).calculate( {
      wordsPerMinute: 100, sentencePause: 2, paragraphPause: 5
    } ), 293 );
  } );

  await t.test( 'supports individual pause options', async () => {
    const duration = new ReadingDuration( text );

    strictEqual( duration.calculate( { sentencePause: 2 } ), 158 );
    strictEqual( duration.calculate( { paragraphPause: 5 } ), 135 );
  } );

  await t.test( 'does not add pauses for a single sentence or paragraph', async () => {
    strictEqual( new ReadingDuration( {
      words: { count: 200 }, sentences: { count: 1 }, paragraphs: { count: 1 }
    } ).calculate( { sentencePause: 2, paragraphPause: 5 } ), 60 );
  } );

  await t.test( 'returns zero for empty input', async () => {
    strictEqual( new ReadingDuration( {
      words: { count: 0 }, sentences: { count: 0 }, paragraphs: { count: 0 }
    } ).calculate(), 0 );
  } );
} );
