# Middle layers

## Component

A component test drives a rendered component through its visible interface and asserts rendered output, interaction results, ARIA state or visibility. It does not assert the shape of an internal store or a hook's private state. Use a fake collaborator to make the boundary deterministic, then assert what the user or consumer of the component can observe.

## Integration

An integration test drives a module, port, adapter or API boundary and asserts the round trip or the assembly result: what comes back, what was persisted at the boundary, or how the wired parts behave together. It does not assert private calls of the collaborators it wires. A stub that supplies the asserted value cannot prove the wiring ran.

## Choosing the layer

Component and integration are two seam types in the middle band with no fixed order between them. Choose by [Layer selection](test-policy.md): the seam must be the real boundary for the risk and must deterministically produce the asserted value. Move to e2e only for the cases listed there; keep the detail matrix in the fast layer.

## Mutation points

Mutate the wiring or the boundary behaviour the case claims to guard: a dropped event between parts, an adapter mapping, a contract mismatch or an assembly result that stops propagating. See [Mutation check](test-policy.md) for the procedure and scope; record results with the template in [Completion criteria](../SKILL.md). A red unit test for the same defect does not replace a middle-layer check when the risk lives in the wiring.
