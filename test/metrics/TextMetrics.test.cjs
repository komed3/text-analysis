const assert = require( 'node:assert/strict' );
const { test } = require( 'node:test' );


const { Parser } = require( '../../dist/cjs/core/Parser.js' );
const { TextMetrics } = require( '../../dist/cjs/metrics/TextMetrics.js' );


const analyze = text => new TextMetrics( new Parser().parse( text ) );


test( 'TextMetrics', async t => {
  await t.test( 'returns zero values for empty input', () => {
    const metrics = analyze( '' );

    assert.equal( metrics.codeUnits, 0 );
    assert.equal( metrics.characters, 0 );
    assert.equal( metrics.words, 0 );
    assert.equal( metrics.sentences, 0 );
    assert.equal( metrics.paragraphs, 0 );

    assert.equal( metrics.averageWordLength, 0 );
    assert.equal( metrics.shortestWordLength, 0 );
    assert.equal( metrics.longestWordLength, 0 );
    assert.equal( metrics.shortestWord, '' );
    assert.equal( metrics.longestWord, '' );
    assert.deepEqual( metrics.wordLengthDistribution, {} );

    assert.equal( metrics.averageSentenceLength, 0 );
    assert.equal( metrics.shortestSentenceLength, 0 );
    assert.equal( metrics.longestSentenceLength, 0 );

    assert.equal( metrics.averageParagraphLength, 0 );
    assert.equal( metrics.shortestParagraphLength, 0 );
    assert.equal( metrics.longestParagraphLength, 0 );
  } );

  await t.test( 'counts text units and structural elements', () => {
    const metrics = analyze( 'Hello world. Goodbye!' );

    assert.equal( metrics.codeUnits, 21 );
    assert.equal( metrics.characters, 21 );
    assert.equal( metrics.words, 3 );
    assert.equal( metrics.sentences, 2 );
    assert.equal( metrics.paragraphs, 1 );
  } );

  await t.test( 'counts Unicode graphemes correctly', () => {
    const metrics = analyze( 'A😀e\u0301!' );

    assert.equal( metrics.codeUnits, 6 );
    assert.equal( metrics.characters, 4 );
    assert.equal( metrics.letters, 2 );
    assert.equal( metrics.emoji, 1 );
    assert.equal( metrics.punctuation, 1 );
    assert.equal( metrics.words, 2 );
  } );

  await t.test( 'counts character categories', () => {
    const metrics = analyze( 'Ab 123! 😀' );

    assert.equal( metrics.letters, 2 );
    assert.equal( metrics.numbers, 3 );
    assert.equal( metrics.whitespace, 2 );
    assert.equal( metrics.punctuation, 1 );
    assert.equal( metrics.emoji, 1 );
    assert.equal( metrics.symbols, 0 );
  } );

  await t.test( 'counts line breaks including CRLF as one', () => {
    assert.equal( analyze( 'A\r\nB\nC\rD\u2028E\u2029' ).lineBreaks, 5 );
  } );

  await t.test( 'calculates word lengths in graphemes', () => {
    const metrics = analyze( 'one two. three' );

    assert.equal( metrics.words, 3 );
    assert.equal( metrics.averageWordLength, 11 / 3 );
    assert.equal( metrics.shortestWordLength, 3 );
    assert.equal( metrics.longestWordLength, 5 );
    assert.equal( metrics.shortestWord, 'one' );
    assert.equal( metrics.longestWord, 'three' );
    assert.deepEqual( metrics.wordLengthDistribution, { 3: 2, 5: 1 } );
  } );

  await t.test( 'calculates sentence lengths in words', () => {
    const metrics = analyze( 'One two. Three.' );

    assert.equal( metrics.sentences, 2 );
    assert.equal( metrics.averageSentenceLength, 1.5 );
    assert.equal( metrics.shortestSentenceLength, 1 );
    assert.equal( metrics.longestSentenceLength, 2 );
  } );

  await t.test( 'calculates paragraph lengths in words', () => {
    const metrics = analyze( 'One.\n\nTwo three.' );

    assert.equal( metrics.paragraphs, 2 );
    assert.equal( metrics.averageParagraphLength, 1.5 );
    assert.equal( metrics.shortestParagraphLength, 1 );
    assert.equal( metrics.longestParagraphLength, 2 );
  } );

  await t.test( 'handles sentences and paragraphs without words', () => {
    const metrics = analyze( '!!!\n\n???' );

    assert.equal( metrics.words, 0 );
    assert.equal( metrics.sentences, 3 );
    assert.equal( metrics.paragraphs, 2 );

    assert.equal( metrics.averageSentenceLength, 0 );
    assert.equal( metrics.averageParagraphLength, 0 );
  } );
} );
