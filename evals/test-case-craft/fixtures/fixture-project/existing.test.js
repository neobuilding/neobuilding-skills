const test = require('node:test');
const assert = require('node:assert/strict');
const { confirmationPanel, contractVersion } = require('./src/checkout.js');

// Audit target 1: a real change detector that locks exact copy/markup the
// approved requirement (requirement.md) explicitly excludes from scope.
test('confirmation copy and markup', () => {
  assert.equal(confirmationPanel(), '<div class="ok">Order placed</div>');
});

// Audit target 2: field value required by the approved external contract.md.
test('contract version', () => {
  assert.equal(contractVersion, '1.0.0');
});
