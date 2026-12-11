const { deepEqual, strictEqual } = require( 'node:assert/strict' );
const test = require( 'node:test' );


const { Probe, probe, factory } = require( '../dist/cjs' );
const input = 'Hi!\n\nHi!', options = { parser: { options: { locale: 'en' } } };
