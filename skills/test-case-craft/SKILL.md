---
name: test-case-craft
description: 'Designs, authors, and reviews software test cases from requirements, risks, defects, incidents, and approved contracts; selects appropriate test layers; audits assertions for coupling and vacuity; and evaluates coverage, regression locks, and mutation evidence. Use this skill whenever the user is planning or writing tests, choosing a test layer, auditing assertions, or asking whether existing tests would catch a real failure — even if they never say "test case", "coverage", or "mutation".'
license: MIT
---

# Test case craft

Follow these rules for the whole run; they are standing instructions, not a one-off checklist.

## Project rules and implementation facts

Use the current user request and applicable safety/tool permissions to determine the requested scope and permitted actions. Read relevant project instructions (such as `AGENTS.md` / `CLAUDE.md`), testing conventions, approved requirements/contracts and ADRs before designing, authoring or auditing tests. Approved requirements, contracts and design decisions describe intended behaviour; project instructions describe project workflow/conventions; source code, manifests, lockfiles, fixtures and runner/framework configuration are evidence of current implementation/toolchain, not silent approval to change the contract. These sources serve different purposes rather than forming a universal numeric priority list. When they conflict or the requested change appears to supersede an approved contract, state the conflict and its impact; do not silently choose one or invent an approval.

Read manifests, scripts and framework configuration only when they are relevant to the requested work or verification. Discover commands, providers, versions and thresholds from the actual project; do not assume Node.js, `package.json` or a particular runner. Record a relevant missing source as `not found`. If a verification cannot be run with the available project facilities, mark it `unverified` and do not claim it passed.

## Scope

`test-case-craft` delivers test claims, coverage, layer/seam selection, authoring, audit and evidence within the user's current authorization. Stay within that scope.

## Modes and five-step workflow

State exactly one main mode: `design`, `author`, `audit` or `mutation-proof`. Pure diagnosis, running tests only to report their output, and unrelated configuration edits are outside this skill. `layer-choice` is normally the Step 3 sub-decision of `design` or `author`; when the user asks only for a layer choice, record `design` with the narrow deliverable and write `N/A: layer-choice-only request, no matrix requested` for Step 2.

| Main mode        | Step 1: project context                                                            | Step 2: coverage matrix                                                                               | Step 3: layer/seam                 | Step 4: author/audit                                               | Step 5: evidence                                                                                                                                            |
| ---------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `design`         | Required                                                                           | Required when dimensions interact or risk/audit warrants it; otherwise record why no matrix is needed | Required                           | `N/A: no test authored`                                            | `N/A: evidence plan is recorded in matrix Notes when a matrix exists, otherwise alongside the no-matrix reason in the Step 2 output; no execution evidence` |
| `author`         | Required                                                                           | Required, or state why no matrix is needed                                                            | Required                           | Required                                                           | Follow the Policy evidence ladder and its mandatory scope                                                                                                   |
| `audit`          | Required                                                                           | Re-map existing tests to source/claim                                                                 | Assess the existing layer and seam | Report findings and rewrite suggestions; edit only when authorised | Classify existing evidence and identify gaps; execute mutation only when authorised and safe                                                                |
| `mutation-proof` | Required to identify the existing test, project command and relevant configuration | `N/A: known test, no new matrix`                                                                      | Use the known layer/seam           | `N/A: no test file authored`                                       | Required: perform and record the authorised mutation check under the Policy                                                                                 |

Every step either runs or carries `N/A: <mode-specific reason>`; a bare `N/A` is not acceptable. Skipping a step is not a failure when the reason is recorded.

1. **Read project context.** Read the relevant approved sources and project conventions. When execution or framework behaviour matters, inspect the actual manifest, scripts, runner/provider configuration and relevant test fixtures. **Done when:** the output distinguishes approved behaviour/contracts from current implementation/toolchain facts; commands and thresholds are traceable to project sources; missing relevant sources say `not found`.

2. **Build the coverage matrix.** Follow [Matrix](references/matrix.md) to map requirements, risks, defects, incidents and approved contracts to claims and scenarios. During design, the layer column stays `TBD`; candidate layers and reasons go in Notes, and high-risk rows carry a proposed mutation/evidence plan there. Do not invent project IDs. A simple claim may state why no matrix is needed. **Done when:** each important claim is traceable to an existing ID, link or source description; independently, a matrix is present when interacting dimensions/risk warrant it, or the output records why no matrix is needed. The matrix is a coverage design, not permission to author every possible combination.

3. **Choose the layer and seam.** Choose by [Layer selection](references/test-policy.md) and read the matching layer reference. Select the narrowest seam that can reliably observe the claim; do not choose by file name, runner or browser usage. Record the chosen seam and confirm it with the user before authoring when the choice would change coverage or safety; a material ambiguity that project facts cannot resolve also calls for clarification. **Done when:** the output names the layer, reason, claim, asserted value and determinism basis, and any seam needing confirmation is confirmed. If no available seam can observe the claim, report the concrete missing contract/boundary and mark the decision `blocked` or `unverified` as appropriate; do not write a vacuous test.

4. **Write tests or audit.** In `author` mode, assert the behaviour at the selected seam; internal hooks may arrange state or aid diagnosis but are not the final behaviour assertion. Apply the separate [Contract Guard](references/test-policy.md) rules to repository-side guards. In `audit` mode, re-map each existing case to its source/claim, classify its evidence and give actionable rewrite suggestions; edit files only when authorised. **Done when:** behaviour assertions observe the claim at its selected seam; each Contract Guard has file-external provenance, an explicit collection expectation, the assertion-shape priority and any exemption carrying reason/owner/scope/review condition; every Boundary Exception has all five fields; an audit records the re-map.

5. **Record failure-sensitivity evidence.** Follow the evidence ladder and the final mandatory scope in [Mutation Evidence](references/test-policy.md). A `mutation-proof` run means an actual authorised, attributable and recoverable mutation check was executed; a plan, mental simulation or unrun mutant is not execution evidence. Ordinary cases do not all require an injected defect. **Done when:** every authored case has the applicable observed evidence rung or an `unverified` record with an owner, a proposed check and a review condition; a design run records only the proposed evidence plan in matrix Notes when a matrix exists, otherwise alongside the no-matrix reason in the Step 2 output, and claims no execution evidence; an audit distinguishes existing evidence from missing evidence and does not claim checks that were not run.

## Reference pointers

Read in this order: policy -> matrix when applicable -> layer reference -> framework reference when applicable. Framework references add tool-specific application; they do not define separate modes.

- [Policy](references/test-policy.md) - read on every run that writes or judges tests; owns layer choice, observable assertions, Boundary Exceptions, Mutation Evidence, Contract Guards and determinism.
- [Matrix](references/matrix.md) - read when scenarios are derived from, or existing tests are re-mapped to, source dimensions.
- [Unit](references/unit-test.md) - read when layer selection chooses an isolated, deterministic Unit seam; Unit is not limited to pure functions.
- [Middle](references/middle-layers.md) - read when layer selection chooses Component or Integration.
- [E2E](references/e2e-test.md) - read for a full application/system journey or a risk that genuinely requires full assembly; an external boundary alone does not automatically require E2E.
- [Vitest](references/vitest.md) - read only when the project uses Vitest and the task needs its API/configuration details.
- [Playwright](references/playwright.md) - read only when the project uses Playwright and the task needs its E2E or real-browser Component details.

## Completion criteria

A run is complete when it states the mode and deliverable; cites the relevant project sources; records the matrix or a no-matrix reason; names the layer, claim, seam and reason; records the behaviour assertion or audit classification; records any Boundary Exception with all five fields; and records the applicable evidence status without claiming unobserved execution. For `design`, the evidence plan lives in matrix Notes when a matrix exists, otherwise alongside the no-matrix reason, and Step 5 claims no execution evidence. For `audit`, distinguish existing evidence from a proposed check. Skipped steps carry an explicit N/A reason.

Use these templates where applicable. References point here instead of inventing another format.

```text
Completion criteria met: <mode-specific criteria>; N/A: <step - reason>.
Audit classification: <test name> - evidenced | unevidenced | invalid | unverified - <why>.
Exemptions: <guard/item> - reason - owner - scope - review condition. An exemption without an owner is incomplete.
Unverified: <test name> - reason - owner - proposed check - review condition. An unverified mark without an owner is incomplete.
Boundary exception:
- Reason: [specific limitation, safety issue, non-determinism, or boundary target]
- Narrowest real ACT interface: [...]
- Observable effect asserted: [...]
- Lower-layer lock: [...]
- Mutation evidence: [... | N/A: reason]
Mutation check:
- Pre-mutation state (bytes/hash/diff): [...]
- Pre-existing dirty changes unaffected: [yes | no - why not verified]
- Mutation applied (description + file/symbol): [...]
- Baseline: [Green + command + stability basis]
- Test + layer: [...]
- Command: [...]
- Tool-reported outcome (exact status/name): [...]
- Claim-level interpretation: [claim-relevant detection | invalid/unrelated failure | equivalent/out-of-scope | unverified] - [why]
- Observable failure/effect: [assertion/output/claim seam]
- Restored: [yes, exact original bytes verified | no - why restoration failed or was not performed]
- Green after restore: [test + command]
- If not detected or attribution is unclear: [evidence-supported diagnosis | unverified + proposed check]
```
