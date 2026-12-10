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
} );
