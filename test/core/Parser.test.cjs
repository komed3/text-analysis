const assert = require( 'node:assert/strict' );
const { test } = require( 'node:test' );


const { Parser } = require( '../../dist/cjs/core/Parser.js' );


test( 'Parser', async t => {
  await t.test( 'parses empty input', () => {
    assert.deepEqual( new Parser().parse( '' ), { text: '', paragraphs: [], sentences: [], words: [], graphemes: [] } );
  } );
} );
