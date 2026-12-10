# Playwright

## Web-first assertions

Assert observable user or system results with auto-retrying assertions, never a private store value. Poll the value that states the requirement, and wait for the committed frame before reading geometry. State geometry invariants with an integer tolerance, not a raw floating-point delta or an exact delivered distance. The general assertion rule lives in [Observable assertions](test-policy.md).

## Trace retries and flaky evidence

Read retry, trace and reporter settings from the project config; treat a flaky result as evidence under [Flaky is evidence](e2e-test.md). Preserve the trace of the failing attempt, including when a retry passes. Do not pin a framework value as a contract guard, and do not remove reporting to hide a failing attempt; [Contract guards](test-policy.md) owns that rule.

## Fixtures workers and parallelism

Read projects, workers, shards and teardown hooks from config rather than assuming them. Isolate resources that cannot be shared - real external systems, exclusive desktop or file access, ports, shared sessions - with a separate project, serialisation or an own invocation, and record the reason and cleanup responsibility. Verify isolation with the actual config and worker pool; the general determinism rule lives in [Determinism and isolation](test-policy.md).

## No fixed sleep as sync

Replace fixed waits with auto-retrying assertions on the observable result. A style-only poll is not enough when a later step reuses an earlier reading: poll the value that becomes the next baseline before using it.

## Automation boundary

When Playwright cannot intercept or drive the real effect, follow [External boundaries](e2e-test.md) and declare a boundary exception. Isolate destructive side effects and restore what the run changed; do not leave a test payload behind.

## Gotchas

- Projects can run in parallel even when parallelisation inside a file is disabled. Verify the actual worker behaviour before assuming two projects share a machine sequentially.
- Pointer and drag events can coalesce under load: an exact delivered distance is not a requirement, while a stable invariant with tolerance is. Assert after the committed frame.
