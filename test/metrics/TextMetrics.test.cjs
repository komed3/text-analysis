const assert = require( 'node:assert/strict' );
const { test } = require( 'node:test' );


const { Parser } = require( '../../dist/cjs/core/Parser.js' );
const { TextMetrics } = require( '../../dist/cjs/metrics/TextMetrics.js' );


const analyze = text => new TextMetrics( new Parser().parse( text ) );
