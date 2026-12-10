const { deepEqual, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { TextMetrics, TextParser } = require( '../../dist/cjs' );
const parser = new TextParser( { options: { locale: 'en' } } );
const analyze = text => new TextMetrics( parser.parse( text ) );
