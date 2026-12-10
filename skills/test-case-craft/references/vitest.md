# Vitest

## Config as truth

Read the project's Vitest config and scripts for setup files, coverage include globs, thresholds and the command to run a suite. Follow the discovery order in [Truth source priority](../SKILL.md); a missing value is `not found`, and a verification without a runnable command is `unverified`. Never cache a command, script name or threshold from another repository.

## Deterministic fixtures

Build time-dependent fixtures with fake timers supplied by the framework and advance them explicitly instead of waiting. Restore clock and global stubs after each test. Keep fixture values independent of the host's path shape; construct the separator shape the behaviour expects. Prefer a fake with real behaviour over interaction mocks, following [Fakes over mocks](unit-test.md).

## Cleanup ownership

Whoever allocates a temporary directory, server port or global stub reclaims it in the matching teardown hook and verifies no residue remains. A guard that only checks "the bad state is absent" is not proof of cleanup; assert that the owned resource was released. Shared workers must not inherit state from a previous suite.

## Contract guards in Vitest

Put contract guards in the project's fastest stable Vitest suite; read the collecting command from config rather than assuming a script name. Assert the logic you wrote, keep that logic in a callable pure function, and never assert that Vitest applies a config value. The rule body and provenance requirements live in [Contract guards](test-policy.md).

## Gotchas

- A coverage `include` list restricted to `*.ts` silently drops a `*.tsx` module from a per-file gate. Read the actual globs and cover every source extension the project ships.
- A stub installed in a hook without a matching restoration leaks into later tests when files share a worker. Pair every installed global with teardown before asserting on later state.
