const test = require('node:test');
const assert = require('node:assert/strict');
const { confirmSubtotal } = require('../src/checkout.js');

test('assembled result keeps discount and contract version', () => {
  const result = confirmSubtotal(5005, 'SAVE');
  assert.equal(result.discount, 501);
  assert.equal(result.contractVersion, '1.0.0');
  assert.equal(result.couponCode, 'SAVE');
});
