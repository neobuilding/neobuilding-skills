# Unit tests

## When to use

Use the Unit layer for an isolated, deterministic, well-bounded behaviour observed through its public interface or result state. Pure logic, state machines and codecs are typical examples but not the only ones; Unit does not mean "must be a pure function" and is not decided by the size of a class or function. If the claim needs a real external resource or an integration seam, do not call it Unit merely because the entry point is a single function or class. [Layer selection](test-policy.md) owns the decision; a unit test is not chosen merely because an artificial mutant can be made to turn it red.

## Assert result state

Assert the returned value, resulting state or decoded structure through the public interface. Do not reach into private fields, module internals or a spy's call log for the final assertion, and do not expose extra production APIs just for testing.

## Fixture data

Build fixtures from independent facts: known-good literals, worked examples or the approved specification. Never recompute the expected value the same way the implementation does. Construct path-shaped fixtures explicitly only when the path separator semantics belong to the claim; do not require every Unit case to cover multiple OS path shapes. Control time and randomness only as much as the claim requires; framework-specific fake-timer APIs belong in the framework reference. A deterministic fixture is not proof that a real path ran.

## Example: discount eligibility and calculation (illustrative rule)

Assume the approved rule for this example is: orders with a pre-tax subtotal of at least 5,000 minor currency units receive 10% off; the discount is rounded half-up to the nearest minor unit; there are no other promotions, fees or tax calculations in scope.

| Case | Subtotal (minor units) | Expected discount | Expected total |
| --- | ---: | ---: | ---: |
| Below threshold | 4,999 | 0 | 4,999 |
| At threshold | 5,000 | 500 | 4,500 |
| One unit above threshold | 5,001 | 500 | 4,501 |
| Half-unit rounding midpoint | 5,005 | 501 | 4,504 |

The 5,005 row is necessary to exercise the stated half-up rounding rule (10% = 500.5 minor units); the other three rows alone would not test that rule.

For each row, act through the calculation's public behavior (for example, `quote = calculateDiscount(subtotal)`) and assert both `quote.discount` and `quote.total` against the table. The function and result shape are illustrative, not a required project API.

- Each data row should be independently identifiable and reportable; native parameterization is appropriate because the seam and assertion shape are the same.
- Expected values come from the stated rule or an independently approved example, not from invoking the production calculation to compute its own expectation.
- This case does not start the UI, call a payment service or read/write a database; those are separate claims and layers.

This example shows only an isolated calculation seam. It does not require a project to have a discount feature, nor does it say the feature needs only these four input rows; concrete boundaries follow the actual requirement/risk.

## Mutation points

Follow [Mutation Evidence](test-policy.md) for the procedure and scope; record the result with the template in [Completion criteria](../SKILL.md). Choose representative mutants around claim-bearing branches or transitions — an equivalence-class boundary, a state transition, a codec round trip or a guard that makes a regression lock meaningful — not arbitrary changes made only to produce a red.
