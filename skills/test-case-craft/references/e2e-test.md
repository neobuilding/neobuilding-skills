# E2E tests

## Real user journeys

Keep e2e cases few and critical: business-critical journeys, risks visible only in full assembly and required environment or platform combinations. Assert the user or system boundary for the claimed journey and leave parameter, boundary-value and detail matrices in fast lower layers. When a case is about a specific environment, enter a named environment from [Matrix](matrix.md) instead of typing literal sizes or versions into the assertion.

## External boundaries

Real dialogs, files, clipboards, IPC and network endpoints are legitimate assertion targets in their own right. Drive the narrowest real interface and observe the real effect. When the automation stack cannot drive or observe that boundary, or the real path is unsafe or nondeterministic, declare a boundary exception under [Boundary exceptions](test-policy.md) with the template in [Completion criteria](../SKILL.md). Do not silently replace the boundary with a mock echo.

## Arrange-only internals

Apply the arrange-only rule in [Observable assertions](test-policy.md): an internal hook may set up state or leave a diagnostic trace, but the assertion stays on the user-visible or system-level result. Browser reconnaissance belongs to `webapp-testing`; its selectors and timing patterns do not become durable assertions.

## Flaky is evidence

A flaky e2e is evidence that the case reaches a real failure path intermittently. Raise the reproduction rate and capture the failure artefact before considering a downgrade; do not weaken the interaction distance or replace an invariant with a magic number to make it pass. Framework-level retries, traces and reporters come from the project config; see [Playwright](playwright.md).

## Downgrade gate

Apply [Layer selection](test-policy.md) and [Mutation check](test-policy.md) to the keep/delete decision, including the mandatory diagnosis before deciding. Never invent a replacement case to preserve a count.
