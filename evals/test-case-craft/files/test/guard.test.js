const test = require('node:test');
const assert = require('node:assert/strict');
const api = require('../src/guard.js');

test('public exports match the approved contract', () => {
  assert.equal(typeof api.calculateDiscount, 'function');
  assert.equal(typeof api.contractVersion, 'string');
  assert.ok(api.PUBLIC_EXPORTS.includes('calculateDiscount'));
  assert.ok(api.PUBLIC_EXPORTS.includes('contractVersion'));
});

test('required configuration collection is non-empty', () => {
  assert.ok(api.REQUIRED_KEYS.length > 0);
});
