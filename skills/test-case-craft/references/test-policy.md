# Test policy

Apply these rules at every layer. Framework references add framework-specific application only.

## Layer selection

Choose the lowest layer whose seam is the real boundary for the risk under test and that can deterministically produce the asserted value. This is a feedback-speed guideline, not a quota and not an invitation to assert internals. Decide from the risk and the claim, not from whether an artificial mutation can be made to turn a test red. A stub that supplies the asserted value does not prove the real path ran. Keep a higher layer when the risk lives in the wiring between components or processes, a real external system, a user or system boundary, a business-critical journey, a required environment/platform combination, or a non-functional property: a red unit test for the same bug does not prove the higher layer redundant. Higher layers stay few and critical and do not repeat a detail matrix already covered below. Contract guards are a cross-cutting test type, not a pyramid layer. Use a mutation check when moving a case down a layer: if it stays green, first check whether the mutant actually changed the behaviour and whether the assertion reached that path; then keep the case with a higher reproduction rate when live behaviour still needs guarding, or remove it as duplicate, unverifiable, or dead behaviour. Never invent a replacement case.

The matrix layer column takes `unit` / `component` / `integration` / `e2e` / `TBD`. A contract guard goes in the type column, never in the layer column.

## Observable assertions and arrange-act-assert

A test is a requirement lock. Assert the observable result at the chosen seam: a unit test asserts a public API, return value or result state; a component test asserts rendered output, interaction result, ARIA state or visibility; an integration test asserts a port/adapter/API round trip or assembly result; an e2e test asserts a user or system boundary. The shared rule is observability at the selected seam, not "user-visible everywhere".

Use white-box knowledge to pick the seam, arrange deterministic fixtures and plan a mutation. Do not promote internal state to the final assertion, and do not assert a mock echo. Name tests with business or domain language that states WHAT, not HOW; `tdd` owns the good-test standard. Arrange, act and assert stay distinguishable so a reviewer can see which line performs the behaviour.

A narrow contract guard is the exception to the requirement-lock rule; it follows **Contract guards**.

## Boundary exceptions

1. Does the claim under test say this real user path works, and is the path safe and deterministic enough to exercise? Drive it and assert at the user/system boundary.
2. Is the target itself a system boundary (bridge, OS menu/dialog, clipboard, real file, network endpoint, IPC)? Assert there through the narrowest real interface; record why no UI proxy exists.
3. If the real path is not the appropriate boundary, is unsafe or nondeterministic, or cannot be driven or observed by the automation stack, use a narrower seam and declare a boundary exception with: the concrete reason, the narrowest real interface used for ACT, the observable effect still asserted, the lower-layer lock, and mutation evidence where applicable.
4. Speed and isolation are valid reasons to choose a lower seam when that seam still tests the behaviour's real claim. They do not justify replacing the ACT or ASSERT boundary of a test that claims to verify a real path.
5. Internal hooks are arrange-only when a real path is the claim; never promote them to the asserted value. Contract guards follow **Contract guards**; they need not assert a real external runtime effect unless the guarded convention claims one.

Record every exception with the `Boundary exception` template in [Completion criteria](../SKILL.md). The five fields are mandatory; an inapplicable mutation entry says `N/A: reason`.

## Mutation check

- A mutation check is a one-off manual check: temporarily break the behaviour under test, confirm the test goes red, restore the original bytes exactly, then confirm green. It proves sensitivity to that injected defect only; it does not prove the test can never pass vacuously; it is not automated mutation testing with seeded mutants and a mutation score.
- Mandatory scope: regression locks, layer downgrades and contract guards always get a mutation check. Ordinary feature tests take the first evidence rung that applies: red-green evidence (the red observed before the implementation that made the test pass); a one-off mutation check on the risk-bearing assertion when no red-green evidence exists; an `unverified` mark with an owner and a proposed check in the `Unverified` format when mutation cannot be run. One mutant must not stand for two independent behaviours.
- A regression test first asserts, at the same selected seam, that the operation actually happened; then it asserts that the bad state is absent. Without the positive assertion, an act that never fires passes vacuously.
- Temporary mutation touches only files authorised for the current task. Restore the exact original bytes before reporting. If exact restoration cannot be guaranteed, do not mutate: record an `unverified` mark in the `Unverified` format with the proposed check.
- If the test stays green, diagnose: did the mutant change the behaviour, did the assertion reach that path, did a fake or stub mask the change, or did config or cache bypass the assertion? For a flaky e2e, follow [Flaky is evidence](e2e-test.md) before any downgrade. For a deterministic test, fix the seam or assertion, or delete the case as duplicate, unverifiable or dead behaviour. Record the exact words "this scenario did not reach the failure path in that run"; never write "it cannot fail".
- Record every mutation in the `Mutation check` format and every skipped mutation in the `Unverified` format in [Completion criteria](../SKILL.md). A `design` or `audit` run gives a plan or evidence classification and claims no evidence it did not observe.

## Contract guards

- Lock only conventions with a provenance outside the file being asserted: a requirement, public API contract, standard, regulatory constraint, ADR, frozen baseline or approved design decision. An assertion that only reflects the current code shape is a change detector.
- A guard locks the repository-side convention. A claim that two systems actually exchange the contract belongs at its integration or e2e boundary under **Layer selection**: a local copy of a schema cannot prove a live exchange, so it must not be downgraded into a fast-suite guard. This is a test-pyramid layer boundary, not a guard exemption.
- Put logic added to a config file into a testable pure function. Assert that logic, not that the framework applies a config value.
- Pin a number only when its source can be named outside the file. Prefer a relation, such as an upper bound or a budget that follows parallelism, over an exact count.
- Choose the assertion shape in this order: an imported object or exported declaration -> a parsed structure -> a narrow extraction from source text -> an occurrence count.
- Patterns must describe the current repository and come from an external convention or a deliberately chosen stable parse structure; never derive them mechanically from the implementation under test.
- A guard is finished when a mutation turns it red and restoring turns green, every collection it iterates has an explicit expectation so that an empty collection cannot pass vacuously, its patterns match the current repository, and every "immutable" item in the decision record has an executable check or a written exemption. Comments describe only what the assertion detects.
- Write exemptions with the `Exemptions` line in [Completion criteria](../SKILL.md): reason, owner, scope and review condition. An exemption without an owner is incomplete.
- Framework landing details - which fast suite collects the guard and where its command comes from - belong to the framework reference. The rule body stays here.

## Determinism and isolation

Keep tests independent and order-independent by default; run them in parallel when they can safely share nothing. Real external systems, exclusive desktop/file/port resources and shared sessions must be serialised or isolated, with the reason, cleanup responsibility and reproduction method recorded as a boundary exception or isolation note. Control time, randomness, network, filesystem and shared state. Synchronise on an observable condition; a fixed sleep is never a synchronisation condition. Whoever allocates a resource cleans it up and verifies that no residue remains. When an environment or platform combination is part of the requirement, name that environment in the matrix rather than typing literals into each test.
