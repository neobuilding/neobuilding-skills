---
name: test-case-craft
description: 'Test case authoring and review: use this for requirement-driven case design; layer selection for a behaviour; writing test cases; assertion audits for implementation coupling and vacuity; mutation checks for regression locks and layer downgrades.'
license: MIT
---

# Test case craft

Follow these rules for the whole run; they are standing instructions, not a one-off checklist.

## Truth source priority

1. User's current instruction, safety and git write rules.
2. Project `AGENTS.md` / `CLAUDE.md`, testing conventions and ADRs.
3. Project `package.json` scripts and detected framework config. Read them at runtime; never cache commands, script names or thresholds.
4. This skill's cross-project rules (`references/test-policy.md`, the layer references and the framework references). A framework reference overrides policy only for framework-specific application; any other conflict returns to policy.
5. Collaborating skills in their own domains (see **Skill routing**).
6. General industry practice.

Discovery order: from the project root upwards, find `AGENTS.md` / `CLAUDE.md` and the test rules they name; then read `package.json` scripts and the detected framework config. Write `not found` for a missing source and use skill defaults. If no runnable command or threshold exists, mark that verification `unverified` and never claim it passed.

Resolve conflicts by this order. Within one level, use the domain ownership in **Skill routing**; project rules win over both skills. State the resolution in the test output or audit output.

## Skill routing

| Domain                                                                                                                   | Owner                                       | Handoff                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Red-green, vertical slice, seam pre-confirmation, general good-test standards (tautology, coupling), boundary mock rules | `tdd`                                       | Pass requirement dimensions, candidate seams, chosen layer, and what each seam catches or misses; record the user-confirmed seam. |
| Browser reconnaissance for local web apps: DOM, screenshots, console, server startup                                     | `webapp-testing`                            | Pass the boundary to observe, journey steps and evidence needed; record the observation used for assertions.                      |
| Requirement matrix, layer choice, boundary exceptions, contract guards, mutation evidence, downgrade gate                | `test-case-craft`                           | State the layer, reason, assertion target and evidence in the output.                                                             |
| Module depth, interface shape and seam placement design                                                                  | `codebase-design` (through `tdd` on demand) | State only which boundary must be observed; do not define modules or APIs.                                                        |

Call `tdd` to run its red-green loop only in `author` mode, when the task is a feature or bug-fix loop and the seam is unconfirmed. Confirm the seam before writing tests. Once the loop starts, `tdd` owns test writing, minimal implementation and slice rhythm; do not restate or override it. When an `audit` judges coupling or tautology, consult `tdd`'s good-test standard for the criteria without calling its loop, and state the borrowed criterion in the audit output.

Call `webapp-testing` only when browser reconnaissance is needed to observe a real boundary or diagnose a user-visible path. Project-level Playwright specs, web-first assertions, retries, fixtures, workers and flaky criteria stay in [Playwright](references/playwright.md). Never copy reconnaissance selectors, `wait_for_timeout` or `networkidle` patterns into durable tests.

When both apply, finish the matrix and layer choice, then confirm the seam before handing off. Reference these skills by name; never copy their body or scripts into this skill.

## Modes and five-step workflow

State exactly one main mode: `design`, `author`, `audit` or `mutation-proof`. Pure diagnosis, running tests for a report, and unrelated configuration edits are outside this skill. `layer-choice` is normally the Step 3 sub-decision of `design` or `author`; when the user asks only for a layer choice, record `design` with the narrow deliverable and write `N/A: layer-choice-only request, no matrix requested` for Step 2.

| Main mode        | Step 1                       | Step 2                                                        | Step 3                                                  | Step 4                                                      | Step 5                                                                                                                       | `tdd`                                                      |
| ---------------- | ---------------------------- | ------------------------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `design`         | Required                     | Required; layer-choice-only requests use the N/A reason above | Layer choice required / no call                         | `N/A: no test written`                                      | `N/A: no execution in design mode; mutation plan is in matrix notes`                                                         | Not called                                                 |
| `author`         | Required                     | Required, or state why no matrix is needed                    | Required; call before writing tests in a red-green loop | Required                                                    | Apply [Mutation check](references/test-policy.md) and its evidence ladder                                                     | Call only while the seam is unconfirmed; then follow `tdd` |
| `audit`          | Required                     | Re-map requirement dimensions                                 | Use to judge the existing layer / no call               | Output rewrite suggestions; edit files only when authorised | Classify existing evidence as `evidenced` / `unevidenced` / `invalid`; mutate only after authorisation for temporary changes | Consult good-test standard; no loop                       |
| `mutation-proof` | Required to resolve the run command | `N/A: known test, no new matrix`                              | Use the known layer                                     | `N/A: no test written`                                      | Required                                                                                                                     | Not called                                                 |

Every step either runs or carries `N/A: <mode-specific reason>` (for example, `N/A: design mode writes no test file`). A bare `N/A` is not acceptable. Skipping a step is not a failure when the reason is recorded.

1. **Read the truth sources.** Follow the discovery order in **Truth source priority**; commands, thresholds and script names are read and used on the spot. **Done when**: every command or threshold cited in the output points back to a project file, and every missing source says `not found`.
2. **Write the requirement matrix.** Follow [Matrix](references/matrix.md) to split the requirement into dimensions and scenarios. During design, the layer column stays `TBD`; candidate layers and reasons go in the notes column, high-risk rows carry a mutation plan there, and Step 3 fixes the layer and re-checks that the expectation is observable there. In execution scope, put mutation record IDs in the evidence column. **Done when**: every case has a requirement ID; combinatorial requirements have a matrix, simple ones explain why not; the matrix is a design backlog and does not authorise writing tests in bulk.
3. **Choose the layer and confirm the seam.** Choose by [Layer selection](references/test-policy.md) and read the matching layer reference. In `author` mode, a red-green loop calls `tdd` before writing tests, lists the seams and what each catches or misses, and waits for the user's confirmation. **Done when**: layer name, reason, asserted value and determinism basis appear in the output, and seam confirmation is complete when `tdd` applies. If no layer can deterministically produce the asserted value, report `blocked` with the contract or observable boundary that needs clarification; do not write a vacuous test.
4. **Write tests or audit.** In `author` mode, assert the publicly observable result at the selected seam; internal hooks are arrange-only, and exceptions follow [Boundary exceptions](references/test-policy.md). In `audit` mode, output rewrite suggestions and edit files only with authorisation. **Done when**: every authored or judged test asserts at its layer's boundary (lower layers: public APIs or result state; e2e: a user or system boundary), no assertion reads internal state or a mock echo, and every exception has all five recorded fields (`N/A: reason` for mutation evidence when it does not apply).
5. **Prove the test can fail.** Apply [Mutation check](references/test-policy.md) in every `author` run; it owns the mandatory scope and the evidence ladder for tests without red-green evidence. Use `webapp-testing` for browser reconnaissance as described in **Skill routing**. **Done when**: every test written carries red-green evidence, a mutation record, or an `unverified` mark with an owner and a proposed check; a mutation that stayed green carries the regulated note "this scenario did not reach the failure path in that run" with a next action; `audit` gives an evidence classification or check plan, and `design` keeps the mutation plan in the matrix notes while claiming no execution evidence.

## Reference pointers

Read in this order: policy -> matrix when applicable -> layer reference -> framework reference when applicable. Framework references modify a branch; they are not separate modes.

- [Policy](references/test-policy.md) - read on every run that produces or judges tests; owns layer choice, observable assertions, boundary exceptions, mutation check, contract guards and determinism.
- [Matrix](references/matrix.md) - read when cases are derived from, or re-mapped to, requirement dimensions.
- [Unit](references/unit-test.md) - read after layer selection picks pure logic, state-machine, or codec work.
- [Middle](references/middle-layers.md) - read after layer selection picks component or integration.
- [E2E](references/e2e-test.md) - read after layer selection picks a real user journey or a real external boundary.
- [Vitest](references/vitest.md) - read when the project uses Vitest and the run writes or audits tests.
- [Playwright](references/playwright.md) - read when the project uses Playwright and the run writes or audits e2e tests.

## Completion criteria

A run is complete when it states the mode and deliverable; cites the project sources used; records requirement dimensions or a no-matrix reason; names a layer with reason and asserted value; asserts or judges observable results at the selected seam; records any boundary exception with all five fields (mutation evidence or N/A: reason); records, for every test written, red-green evidence, a mutation record or an `unverified` mark with an owner and a proposed check, plus the regulated non-reach note when a mutation stayed green; and logs `tdd` / `webapp-testing` handoffs when used. Skipped steps carry an explicit N/A reason.

Use these templates verbatim. References point here instead of inventing another format.

```text
Completion criteria met: <mode-specific criteria>; N/A: <step - reason>.
Audit classification: <test name> - evidenced | unevidenced | invalid - <why>.
Handoff: <skill> - <inputs> - <recorded result>.
Exemptions: <guard/item> - reason - owner - scope - review condition. An exemption without an owner is incomplete.
Unverified: <test name> - reason - owner - proposed check - review condition. An unverified mark without an owner is incomplete.

Boundary exception:
- Reason: [specific limitation, safety issue, non-determinism, or boundary target]
- Narrowest real ACT interface: [...]
- Observable effect asserted: [...]
- Lower-layer lock: [...]
- Mutation evidence: [... | N/A: reason]

Mutation check:
- Mutation applied (description + file/symbol): [...]
- Test + layer: [...]
- Command: [...]
- Red observed at: [failing line/output]
- Restored: [yes, exact original bytes | no - why not executed]
- Green observed at: [test + command]
- If not red: [diagnosis including the exact words "this scenario did not reach the failure path in that run" + next action | N/A: reason]
```
