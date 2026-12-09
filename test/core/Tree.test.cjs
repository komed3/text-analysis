const assert = require( 'node:assert/strict' );
const { test } = require( 'node:test' );


const { Parser } = require( '../../dist/cjs/core/Parser.js' );
const { Tree } = require( '../../dist/cjs/core/Tree.js' );


test( 'Tree', async t => {
  await t.test( 'creates an empty root for empty input', () => {
    const tree = new Tree( new Parser().parse( '' ) );
    assert.deepEqual( tree.root, { type: 'text', text: '', start: 0, length: 0, children: [] } );
  } );
} );
