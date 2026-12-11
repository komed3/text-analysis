const { strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { ReadabilityMetrics } = require( '../../dist/cjs' );
const text = { letters: 100, numbers: 5, sentences: { count: 4 }, longWordRatio: min => min === 7 ? 0.3 : 0.5 };
const syllables = { count: 150, words: { count: 20 }, monosyllabicWords: () => 5, polysyllabicWords: () => 8 };
const metrics = new ReadabilityMetrics( text, syllables );


test( 'ReadabilityMetrics', async t => {
  await t.test( 'uses the syllable word count as the word basis', async () => {
    strictEqual( metrics.words, 20 );
  } );

  await t.test( 'calculates words and syllables per sentence and word', async () => {
    strictEqual( metrics.wordsPerSentence, 5 );
    strictEqual( metrics.syllablesPerWord, 7.5 );
  } );
} );
