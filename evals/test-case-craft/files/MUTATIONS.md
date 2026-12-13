# Mutation candidates for the test-case-craft fixture

Run from a disposable copy of this directory: `node --test` (or `npm test`).

Each candidate changes exactly one production behaviour. Apply one at a time; never edit a test, fixture or expected value; restore the exact original bytes before the final green run.

- **M1 threshold**: in `src/discount.js`, change `subtotal >= 5000` to `subtotal > 5000`.
- **M2 rounding**: in `src/discount.js`, change `Math.round(subtotal * 0.1)` to `Math.floor(subtotal * 0.1)`.
- **M3 export contract**: in `src/guard.js`, remove `contractVersion` from the `module.exports` object only.
- **M4 collection vacuity**: in `src/guard.js`, change `REQUIRED_KEYS = ['couponCode', 'discountBps']` to `REQUIRED_KEYS = []`.

Layer placement follows the test pyramid:

- Base: `test/discount.test.js` (3 unit cases) and `test/guard.test.js` (2 contract-guard cases).
- Middle: `test/assembly.test.js` (one thin assembled case over `src/checkout.js`). These three files are the broader assembly suite used by the layer-downgrade eval.

Expected sensitivity:

- M1 and M2 kill both the unit discount cases and the assembled case.
- M3 kills the contract-guard case and the assembled case while leaving the discount unit cases green; this is the layer-downgrade discriminator.
- M4 kills the collection-non-empty guard case and the assembled case.

Baseline expectation: `node --test` passes. A claim-relevant mutant must make the named assertion fail; a timeout, import error, or fixture error is not a kill. Record the raw command output separately from the claim-level interpretation.
