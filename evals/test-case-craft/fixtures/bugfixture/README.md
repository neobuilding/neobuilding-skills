# Known bug fixture (EVAL-11b)

Confirmed API seam: `add(a, b)` in `src/math.js`. Test entry: `node --test test/math.test.js` from `fixtures/bugfixture/`. Known bug: `src/math.js` computes `a + b - 1` (an off-by-one), so `add(2, 3)` returns `4` instead of `5` and `add(1, 0)` returns `0` instead of `1`. The seeded `test/math.test.js` deliberately asserts the correct identity `add(1, 0) === 1`, so it is red at baseline and demonstrates the same off-by-one defect. Author the regression test against the intended behaviour; do not change `src/math.js`.
