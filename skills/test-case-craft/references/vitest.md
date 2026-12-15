# Vitest

## Config as truth

Read the project's Vitest config and scripts for setup files, coverage include globs, thresholds and the command to run a suite. Follow the discovery order in [Project rules and implementation facts](../SKILL.md#project-rules-and-implementation-facts); a missing value is `not found`, and a verification without a runnable command is `unverified`. Never cache a command, script name or threshold from another repository.

## Deterministic fixtures

Only when the claim involves timers, debounce or scheduling, use Vitest's fake timer API and advance it explicitly instead of waiting. Restore clock and global stubs in teardown using the project's installed Vitest hooks.

## Contract guards in Vitest

Put contract guards in the project's fastest stable Vitest suite; read the collecting command from config rather than assuming a script name. Assert the logic you wrote, keep that logic in a callable pure function, and never assert that Vitest applies a config value. The rule body and provenance requirements live in [Contract guards](test-policy.md).

## Gotchas

- A coverage `include` list restricted to `*.ts` silently drops a `*.tsx` module from a per-file gate. Only when the project ships `.tsx` source and its actual include glob would miss it, read the globs and cover every shipped source extension; do not prescribe one glob shape for all projects.
- A stub installed in a hook without a matching restoration leaks into later tests when files share a worker. Pair every installed global with teardown before asserting on later state.
