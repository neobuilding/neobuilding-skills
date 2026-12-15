const test = require('node:test');
const assert = require('node:assert/strict');
const { add } = require('../src/math.js');

// Placeholder seeded test; the eval asks the agent to author the regression case.
test('add zero is identity', () => { assert.equal(add(1, 0), 1); });
