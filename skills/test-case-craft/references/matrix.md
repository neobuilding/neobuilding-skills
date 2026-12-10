# Matrix

## When to build

Build a matrix when a requirement has interacting dimensions, risk-heavy scenarios, or when an audit must re-map existing tests to requirements. A simple requirement may state why no matrix is needed. Build the matrix before choosing layers: during design, the layer column stays `TBD`, candidate layers and reasons go in the notes column, and high-risk rows carry a mutation plan there.

## Template

| ID / requirement / risk | Dimensions and values (invalid, boundary, state transition) | Scenario (arrange -> act) | Observable expectation | Layer | Type | Notes | Evidence |
| ----------------------- | ----------------------------------------------------------- | ------------------------- | ---------------------- | ----- | ---- | ----- | -------- |
|                         |                                                             |                           |                        |       |      |       |          |

- The first column carries a traceable requirement or risk ID and a one-line description. Test names and mutation records refer back to that ID.
- The notes column holds candidate layers and reasons; high-risk rows hold the mutation plan. The layer column is fixed in Step 3 while the reason stays.
- The evidence column holds a requirement quotation or section, an observed boundary, a mutation record ID, or `none yet`. It never holds framework internals.
- Layer values follow [Layer selection](test-policy.md): `unit` / `component` / `integration` / `e2e` / `TBD`. Type values are `behaviour` or `contract guard`; a contract guard is marked in the type column and never in the layer column.
- Every expectation must be observable at the layer named in the row.

## Dimension sources

Derive dimensions from requirement semantics, not code branches: equivalence classes, boundary values and state transitions. Stateful requirements use explicit state transitions. Platform, viewport, browser, environment and language dimensions are capability or environment dimensions: maintain them as named environments unless the requirement couples them to the business outcome. Keep representative values rather than the full product of dimensions.

## Exclusions and pairwise

When dimensions multiply beyond a reviewable set, use pairwise coverage and keep representative values. Record every excluded combination with its reason, so an exclusion is a decision rather than an omission. Representative values control the row count; the matrix is a design backlog, not permission to write every row as a test.

## Traceability

A row is the traceability unit between a requirement scenario and its coverage, not a mandate for one e2e per row. High layer rows carry only the risk that cannot be observed below them; the detail matrix lives in fast lower layers. Audit runs re-map tests to requirement IDs and classify the evidence for each row.
