const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateDiscount } = require('./src/discount.js');
const { contractVersion } = require('./src/guard.js');

// Audit target 1: locks an independent rule boundary, no observed run evidence recorded here.
test('discount boundary', () => { assert.equal(calculateDiscount(5000), 500); });

// Audit target 2: implementation-coupled assertion with no cited external source.
test('internal export shape', () => { assert.equal(typeof contractVersion, 'string'); });
