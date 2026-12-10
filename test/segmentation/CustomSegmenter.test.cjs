const {} = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { resolveSegmenter, TextParser } = require( '../../dist/cjs' );
class CustomSegmenter { segment ( text ) { return text ? [ {
  type: 'other', text, start: 0, end: text.length, length: text.length
} ] : [] } }
