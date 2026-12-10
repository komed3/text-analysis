const { deepEqual, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { TextParser } = require( '../../dist/cjs' );
const parser = new TextParser( { options: { locale: 'en' } } );


test( 'TextParser', async t => {} );
