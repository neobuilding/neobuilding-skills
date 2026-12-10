# Unit tests

## When to use

Use the unit layer for pure logic, state machines and protocol codecs whose asserted value can be produced deterministically through a public API or result state. [Layer selection](test-policy.md) owns the decision; a unit test is not chosen merely because an artificial mutant can be made to turn it red. Seam choice and the red-green loop belong to `tdd`; call it before writing tests when the seam is unconfirmed.

## Fakes over mocks

Prefer a fake with real, simplified behaviour over a mock that verifies interactions. A stub may supply an input that determinism requires, but the assertion must be about the result state, not about which method was called or what the stub returned. Restore every temporary stub. Interaction-verification rules in this domain belong to `tdd`.

## Assert result state

Assert the returned value, the resulting state or the decoded structure through the public interface. Do not reach into private fields, module internals or a spy's call log for the final assertion. A test name states the domain behaviour, not the implementation path.

## Fixture data

Build fixtures from independent facts: known-good literals, worked examples or the specification. Never recompute the expected value the same way the implementation does. Construct path-shaped fixtures explicitly for the separator shape the behaviour branches on instead of inheriting the host's shape. Control the clock, randomness and external inputs; a deterministic fixture is not proof that a real path ran.

## Mutation points

Mutate the branch or transition that carries the requirement: a boundary of an equivalence class, a state transition, a codec round trip, or the guard that makes a regression lock positive. One mutant corresponds to one behaviour. See [Mutation check](test-policy.md) for the procedure, scope and vocabulary; record the result with the template in [Completion criteria](../SKILL.md).

## Handoffs

Pass candidate seams, chosen layer and what the seam catches or misses to `tdd` before entering the red-green loop. Coverage thresholds, include globs and commands come from the project's framework config at runtime; never cache a number. Vitest-specific application lives in [Vitest](vitest.md).
