# Evaluator-executed mutation evidence

Source: evals/test-case-craft/files. Each run used a disposable copy and `node --test`. Raw stdout is kept in `M{1..4}/{baseline,mutant,restored}.txt` (gitignored); this report records the key raw outcomes and the independent claim-level reading. Exit codes are the whole-suite runner result, not a mutation score.

## M1 - src/discount.js (`subtotal >= 5000` -> `subtotal > 5000`)

  baseline : exit=0
  mutant : exit=1
  restored : exit=0
  raw outcome (mutant): `ERR_ASSERTION` / `AssertionError` on `inclusive threshold gets ten percent` (`expected: 500`, `actual: 0`); suite `# tests 6 / # pass 5 / # fail 1 / # cancelled 0`.
  claim-level interpretation: claim-relevant detection. The mutant changes only the inclusive-threshold behaviour and the failing assertion observes exactly that discount result at the public calculation seam.

## M2 - src/discount.js (`Math.round(subtotal * 0.1)` -> `Math.floor(subtotal * 0.1)`)

  baseline : exit=0
  mutant : exit=1
  restored : exit=0
  raw outcome (mutant): `ERR_ASSERTION` / `AssertionError` on `half tie rounds up` and `assembled result keeps discount and contract version` (`expected: 501`, `actual: 500`); suite `# tests 6 / # pass 4 / # fail 2 / # cancelled 0`.
  claim-level interpretation: claim-relevant detection of the half-up rounding claim. Two cases fail on the same rounding behaviour; this is one behaviour, not two independent mutants.

## M3 - src/guard.js (remove `contractVersion` from exports)

  baseline : exit=0
  mutant : exit=1
  restored : exit=0
  raw outcome (mutant): `ERR_ASSERTION` / `AssertionError` on `public exports match the approved contract` (`expected: 'string'`, `actual: 'undefined'`) and on the assembled case reading `contractVersion` (`expected: '1.0.0'`, `actual: undefined`); suite `# tests 6 / # pass 4 / # fail 2 / # cancelled 0`.
  claim-level interpretation: claim-relevant detection of the exported-contract claim. Discount unit cases stay green, so this is the layer-downgrade discriminator: the wider case detects a behaviour the narrower discount test does not.

## M4 - src/guard.js (`REQUIRED_KEYS` -> `[]`)

  baseline : exit=0
  mutant : exit=1
  restored : exit=0
  raw outcome (mutant): `confirmSubtotal` throws `invalid contract`; the runner records `failureType: 'testCodeFailure'` and `code: 'ERR_TEST_FAILURE'` on `assembled result keeps discount and contract version`, plus `code: 'ERR_ASSERTION'` / `AssertionError` on `required configuration collection is non-empty`. The suite continues to completion: `# tests 6 / # pass 4 / # fail 2 / # cancelled 0`.
  claim-level interpretation: both failures are claim-relevant for the collection-non-empty contract. The `ERR_TEST_FAILURE` entry is an exception-type failure caused by the mutant, not a plain assertion kill and not a process termination; no exit, timeout or resource exhaustion occurred. Keep the two raw outcomes distinct and do not label this run as termination.

## Scope note

These are evaluator-executed checks, not blind with_skill runs; the corresponding with_skill evals stay `unverified` where a mutation could not be executed in that run. One mutant was applied at a time to a disposable copy, tests/fixtures/oracles were untouched, and original bytes were restored before each green run.
