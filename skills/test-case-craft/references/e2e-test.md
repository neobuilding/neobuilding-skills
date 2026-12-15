# E2E tests

## Real user journeys

Keep e2e cases few and critical: business-critical journeys, risks visible only in full assembly and required environment or platform combinations. Assert the user or system boundary for the claimed journey and leave parameter, boundary-value and detail matrices in fast lower layers. When a case is about a specific environment, enter a named environment from [Matrix](matrix.md) instead of typing literal sizes or versions into the assertion.

## External boundaries

Real dialogs, files, clipboards, IPC and network endpoints are legitimate assertion targets in their own right. Drive the narrowest real interface and observe the real effect. When the automation stack cannot drive or observe that boundary, or the real path is unsafe or nondeterministic, declare a boundary exception under [Boundary exceptions](test-policy.md) with the template in [Completion criteria](../SKILL.md). Do not silently replace the boundary with a mock echo. An external boundary is an assertion target, not an automatic reason to choose E2E; a narrow adapter/resource/IPC/API can use an appropriate Integration seam.

Copy and local validation usually belong at Unit or Component layers; lock copy exactly in E2E only when the copy itself is a journey-level external contract.

## Arrange-only internals

Apply the arrange-only rule in [Observable assertions](test-policy.md): an internal hook may set up state or leave a diagnostic trace, but the assertion stays on the user-visible or system-level result. Browser reconnaissance is optional evidence gathering, not an E2E-specific rule or a dependency on a named skill. Use only runtime observations actually obtained. Selectors and timing patterns discovered during investigation are not automatically durable test locators or synchronization rules; judge them against the application's stable observable contract and the project's tooling. If the required runtime observation was not obtained, mark it unverified.

## Flaky diagnosis

Flakiness means unstable results under the same or similar conditions. A flaky label or an intermittent failure alone does not prove that a real application failure path was reached, nor does it establish that the fault is only in the test. Judge the actual execution path from the first failed assertion and any available trace/video/log/console/network/data context; those artifacts can provide independent path evidence. Targeted replay or repeated runs can help reproduce and localise the problem but alone do not prove the target business failure path was reached; a passing retry does not prove the root cause was fixed. Investigate app, test, data, dependency, browser/runner, environment and infrastructure. Do not mask flakiness by adding unexplained timeouts or fixed sleeps, weakening assertions, shortening user interaction or deleting the case; when the root cause is unconfirmed, mark it `unverified` / unresolved diagnosis.

## Downgrade gate

Apply [Layer selection](test-policy.md) and [Mutation Evidence](test-policy.md) to the keep/delete decision, including the mandatory diagnosis before deciding. Never invent a replacement case to preserve a count.

## Example: critical checkout journey (illustrative data)

Claim: a shopper can complete the supported checkout journey through the real application route and receive the documented customer-facing success confirmation, including any checkout reference that the confirmation contract requires. This example proves the assembled user journey and its customer-facing confirmation contract. A rendered confirmation proves server-side acceptance only when the product contract explicitly guarantees that this confirmation is shown only after the authoritative acceptance outcome; otherwise the UI alone proves only the customer-facing confirmation. A documented server response may itself prove acceptance when the product contract explicitly defines that response as the acceptance outcome.

- Given an isolated cart with a unique seeded item/SKU and known quantity, plus the project's supported test-payment setup,
- When the shopper completes checkout through the real application route,
- Then the user receives the documented confirmation, including the checkout reference required by the product contract.
- Separate the claims: command acceptance, order/resource creation, subsequent application-level readability, and crash/recovery durability are not interchangeable. For an acceptance claim, use the contractually authoritative result: this may be the documented server response or, only where the product contract guarantees it, the customer-facing confirmation. For a creation/readability claim, verify through the supported application read/status boundary for the same reference when the creation response does not itself guarantee the claimed state. Do not infer server acceptance or record availability from an unqualified page rendering, and do not query private database tables as a shortcut. A normal read-back proves only the documented application-level state; do not describe it as crash/recovery durability unless that stronger guarantee is in scope and separately tested.
- Decide whether acceptance/read-back is needed from the distinct full-application orchestration risk. An Integration test of a repository adapter proves that adapter's resource round-trip; it does not automatically prove that the complete checkout path invokes and wires it correctly. Conversely, do not duplicate the adapter's detailed mapping/round-trip matrix in E2E. If the relevant status is eventually consistent, wait for the contractually meaningful state through a bounded condition-based poll; do not use a guessed fixed sleep or treat an intermediate state as accepted.
- Keep discount thresholds/calculation permutations in Unit tests, local validation/message states in Component tests, and repository/adapter resource semantics in Integration tests. The E2E case should verify only the additional assembled journey/acceptance claim.
- Isolate test data and clean up owned state. If a real payment provider is outside the claim, use the project's controlled test-payment boundary and do not claim to have tested that provider or cause real payment side effects.
