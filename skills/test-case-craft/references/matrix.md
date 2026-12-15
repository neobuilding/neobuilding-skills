# Matrix

## When to build

Build a matrix when source dimensions interact, risk-heavy scenarios exist, or an audit must re-map existing tests to their source/claim. A simple claim may state why no matrix is needed. Build the matrix before choosing layers: during design, the layer column stays `TBD`, candidate layers and reasons go in notes, and high-risk rows carry a proposed mutation/evidence plan there.

## Template

| Source / claim | Dimensions and values | Scenario (arrange -> act) | Observable expectation / seam | Layer | Type | Notes | Evidence |
| -------------- | --------------------- | ------------------------- | ----------------------------- | ----- | ---- | ----- | -------- |
|                |                       |                           |                               |       |      |       |          |

- The first column carries a traceable requirement/risk/defect/incident/approved-contract ID or link and a one-line description of the claim it protects. Use an existing source document, issue link, user request or risk description when no ID exists; do not invent project IDs. Test names and mutation records refer back to that source/claim.
- One source may protect several independent claims/seams: repeat the parent source reference and split into separate rows, with one main scenario, one observable expectation and one final layer per row. This is not one E2E per row and requires no CASE numbering scheme.
- For the same behaviour, seam and assertion shape, different inputs may be parameterised; each parameter data row must be independently identifiable and reportable in the runner, not hidden in a hand-written loop. Different preparation, branching or assertions are split into separate cases.
- The notes column holds candidate layers and reasons; high-risk rows hold the proposed mutation/evidence plan. The layer column is fixed in Step 3 while the reason stays.
- The evidence column holds a source quotation or section, an observed boundary, the name/link/locatable reference of an existing mutation record, or `none yet`. It never holds framework internals and does not create a repository-wide Mutation ID scheme.
- Layer values follow [Layer selection](test-policy.md): `unit` / `component` / `integration` / `e2e` / `TBD`. Type values are `behaviour` or `contract guard`; a contract guard is marked in the type column and never in the layer column. Contract Guard provenance follows the guard rules and is not disguised as an ordinary behaviour requirement row.
- Every expectation must be observable at the layer named in the row and must state the boundary actually observed and the expected result.

## Dimension sources

Distinguish behaviour/input dimensions from execution-environment dimensions. Derive behaviour/input dimensions from the semantics and evidence of requirements, risks, defects, incidents and approved contracts — input classes, permissions, business states, configuration options and their interactions — not by reversing code branches. OS/platform, browser/viewport, runtime/provider version, locale and timezone belong by default in a separate environment-compatibility/CI execution matrix and are not crossed with every business input. Bring an environment factor into the relevant coverage matrix only when the product/system claim explicitly requires consistent behaviour across environments or evidence shows the environment changes the result. A factor can be both an environment choice and a behaviour dimension (for example locale affecting formatting); decide by the claim being protected. Programming language is not a default business dimension. Stateful claims use explicit state transitions; keep representative values rather than a full product.

## Exclusions and pairwise

Pairwise is not a default sufficient coverage standard (some failures need three or more interacting factors). Choose pairwise or a higher t-way strength from domain interaction knowledge, historical defects, risk and cost; the absence of a known high-order incident does not prove pairwise is sufficient. State value constraints and infeasible combinations when generating combinations, add known or high-impact higher-order combinations, and record the chosen t-way strength, representative values, constraints, risk exceptions and important exclusion reasons without enumerating the Cartesian product of irrelevant combinations. Record important exclusions rather than every unselected combination. The matrix is a design backlog, not permission to write every row as a test.

## Traceability

A row is the traceability unit between a source/claim scenario and its coverage, not a mandate for one e2e per row. High layer rows carry only the risk that cannot be observed below them; the detail matrix lives in fast lower layers. Audit runs re-map tests to their source/claim and classify the evidence for each row.
