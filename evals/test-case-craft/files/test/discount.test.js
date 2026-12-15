const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateDiscount } = require('../src/discount.js');

test('below threshold has no discount', () => {
  assert.equal(calculateDiscount(4999), 0);
});

test('inclusive threshold gets ten percent', () => {
  assert.equal(calculateDiscount(5000), 500);
});

test('half tie rounds up', () => {
  assert.equal(calculateDiscount(5005), 501);
});
