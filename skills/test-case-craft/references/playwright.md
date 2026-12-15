# Playwright

## Web-first assertions

Assert observable user or system results with auto-retrying assertions, never a private store value. Poll the value that states the requirement. Before reading DOM geometry or computed layout, confirm with a claim-related observable condition that the DOM/state has updated; if the layout itself changes asynchronously, use a bounded condition-based assertion or poll on the target geometry invariant or stable state. Do not use an unconditional extra frame, fixed sleep or assumption that animation has completed as synchronisation; a single frame update does not guarantee CSS transitions or async layout have finished. State geometry invariants as a meaningful CSS-pixel tolerance/range derived from the product claim and browser environment, not a raw floating-point delta, an exact delivered distance or an arbitrarily large tolerance. DOM geometry and screenshot raster pixels are different assertion semantics; consider `deviceScaleFactor` / DPR only for screenshot/device-pixel claims. The general assertion rule lives in [Observable assertions](test-policy.md).

## Trace retries and flaky evidence

Read retry, trace and reporter settings from the project config; consult [Flaky diagnosis](e2e-test.md) before treating a flaky result as evidence — a flaky label alone does not prove the failure path was reached. Preserve the failing attempt's trace, screenshot and log, including when a retry passes. Do not pin a framework default or a version-dependent config value as a contract guard unless an external contract explicitly requires that value, and do not remove reporting to hide a failing attempt; [Contract guards](test-policy.md) owns that rule.

## Fixtures workers and parallelism

Read projects, workers, shards and teardown hooks from config rather than assuming them. Isolate resources that cannot be shared — real external systems, exclusive desktop or file access, ports, shared sessions — with a separate project, serialisation or an own invocation, and record the reason and cleanup responsibility. Verify isolation with the actual config and worker pool; the general determinism rule lives in [Determinism and isolation](test-policy.md).

## No fixed sleep as sync

Replace fixed waits with auto-retrying assertions on the observable result. Wait for the observable condition the next action actually depends on, or for a stable result. Only when a business contract defines a time window and the claim is that no event or side effect occurs inside it, wait for that observation window.

## Pointer and drag

Assert the user-observable final result or a stable geometry invariant; do not require delivered coordinates to equal input coordinates exactly unless the coordinates themselves are the product contract.

## Automation boundary

When Playwright cannot intercept or drive the real effect, follow [External boundaries](e2e-test.md) and declare a boundary exception. Isolate destructive side effects and restore what the run changed; do not leave a test payload behind.

## Component testing

If the project uses Playwright's Component browser harness, mark the case at the Component layer. Read version-specific API support from the installed Playwright version and its official docs; do not assume experimental CT APIs are available, and do not require an existing project to migrate or upgrade to a new API.

## Gotchas

- Projects can run in parallel even when parallelisation inside a file is disabled. Verify the actual worker behaviour before assuming two projects share a machine sequentially.
