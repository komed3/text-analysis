const { deepEqual, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { TextMetrics, TextParser } = require( '../../dist/cjs' );
const parser = new TextParser( { options: { locale: 'en' } } );
const analyze = text => new TextMetrics( parser.parse( text ) );


test( 'TextMetrics', async t => {
  await t.test( 'counts text elements and Unicode characters', async () => {
    const metrics = analyze( 'Hi 42!\n🙂' );

    strictEqual( metrics.codeUnits, 9 );
    strictEqual( metrics.characters, 8 );
    strictEqual( metrics.letters, 2 );
    strictEqual( metrics.numbers, 2 );
    strictEqual( metrics.whitespace, 2 );
    strictEqual( metrics.punctuation, 1 );
    strictEqual( metrics.symbols, 0 );
    strictEqual( metrics.emoji, 1 );
    strictEqual( metrics.lineBreaks, 1 );

    strictEqual( metrics.uppercase, 1 );
    strictEqual( metrics.uppercaseRatio, 0.5 );
    strictEqual( metrics.hasNumbers, true );
  } );

  await t.test( 'calculates word, sentence and paragraph metrics', async () => {
    const metrics = analyze( 'A bb bb 123. Longword!' );

    deepEqual( metrics.words, { count: 5, total: 16, average: 3.2, median: 2, min: 1, max: 8 } );
    deepEqual( metrics.sentences, { count: 2, total: 5, average: 2.5, median: 2.5, min: 1, max: 4 } );
    deepEqual( metrics.paragraphs, { count: 1, total: 5, average: 5, median: 5, min: 5, max: 5 } );

    strictEqual( metrics.shortestWord, 'A' );
    strictEqual( metrics.longestWord, 'Longword' );
  } );

  await t.test( 'calculates length distributions', async () => {
    const metrics = analyze( 'A bb bb 123. Longword!' );

    deepEqual( metrics.wordLengthDistribution(), { 1: 1, 2: 2, 3: 1, 8: 1 } );
    deepEqual( metrics.sentenceLengthDistribution(), { 1: 1, 4: 1 } );
    deepEqual( metrics.paragraphLengthDistribution(), { 5: 1 } );
  } );

  await t.test( 'calculates word frequencies and unique words', async () => {
    const metrics = analyze( 'Hello hello HELLO world 42 42' );

    deepEqual( { ...metrics.wordFrequency() }, { hello: 3, world: 1, 42: 2 } );
    deepEqual( metrics.uniqueWords(), [ '42', 'hello', 'world' ] );
    deepEqual( metrics.hapaxLegomena(), [ 'world' ] );
  } );

  await t.test( 'filters short and long words', async () => {
    const metrics = analyze( 'Hello hello HELLO world 42 42' );

    deepEqual( metrics.shortWords(), [ '42' ] );
    deepEqual( metrics.longWords(), [] );

    deepEqual( metrics.longWords( 5 ), [ 'hello', 'world' ] );

    strictEqual( metrics.shortWordRatio(), 2 / 6 );
    strictEqual( metrics.longWordRatio(), 0 );
    strictEqual( metrics.longWordRatio( 5 ), 4 / 6 );
  } );

  await t.test( 'calculates the Honoré R statistic', async () => {
    strictEqual( analyze( 'a b a c' ).honoresR(), 300 * Math.log( 4 ) );
  } );

  await t.test( 'returns zero values for empty text', async () => {
    const metrics = analyze( '' );

    strictEqual( metrics.codeUnits, 0 );
    strictEqual( metrics.characters, 0 );
    strictEqual( metrics.letters, 0 );
    strictEqual( metrics.numbers, 0 );
    strictEqual( metrics.whitespace, 0 );
    strictEqual( metrics.punctuation, 0 );
    strictEqual( metrics.symbols, 0 );
    strictEqual( metrics.emoji, 0 );
    strictEqual( metrics.lineBreaks, 0 );

    deepEqual( metrics.words, { count: 0, total: 0, average: 0, median: 0, min: 0, max: 0 } );
    deepEqual( metrics.sentences, { count: 0, total: 0, average: 0, median: 0, min: 0, max: 0 } );
    deepEqual( metrics.paragraphs, { count: 0, total: 0, average: 0, median: 0, min: 0, max: 0 } );

    strictEqual( metrics.shortestWord, '' );
    strictEqual( metrics.longestWord, '' );
    strictEqual( metrics.uppercase, 0 );
    strictEqual( metrics.uppercaseRatio, 0 );
    strictEqual( metrics.hasNumbers, false );

    deepEqual( metrics.wordLengthDistribution(), {} );
    deepEqual( metrics.sentenceLengthDistribution(), {} );
    deepEqual( metrics.paragraphLengthDistribution(), {});
    deepEqual( { ...metrics.wordFrequency() }, {} );

    deepEqual( metrics.uniqueWords(), [] );
    deepEqual( metrics.hapaxLegomena(), [] );
    deepEqual( metrics.shortWords(), [] );
    deepEqual( metrics.longWords(), []);

    strictEqual( metrics.shortWordRatio(), 0 );
    strictEqual( metrics.longWordRatio(), 0 );
    strictEqual( metrics.honoresR(), 0 );
  } );
} );
