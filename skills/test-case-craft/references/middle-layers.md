# Middle layers

## Component

- Observe the current claim through a single rendered component's outward interface; do not use a private store or hook state as the final assertion. Visible interface / rendered output / ARIA state already covers user-perceivable semantics; framework-specific role/name and interaction APIs belong in the framework reference.
- Do not fake children or collaborators unconditionally. Keep a real child or collaborator when it belongs to the current claim and its real implementation is controllable and stable; consider a narrow substitute only for an out-of-claim boundary or a dependency that must be controlled. A substitute must not bypass the seam under test.
- Retry queries or assertions to observe state; do not repeat click, submit or write side effects inside the retry callback. Wait around the observable condition tied to the claim.
- `loading` / `empty` / `error` / `disabled` / `focus` are optional state examples, not a checklist every component must enumerate.

## Real-browser isolated Component

- When the claim needs real layout, computed style, scroll, focus indicators or browser-native component interaction that a simulated DOM cannot prove, consider the project's existing isolated real-browser component harness.
- Mounting a component alone to verify its own claim is still `component`; the browser is a runtime environment, not a fifth layer. The test environment must provide the CSS/theme/provider/viewport prerequisites the claim needs, otherwise the related behaviour cannot be claimed verified.
- If the claim actually depends on a global shell, routing, cross-component wiring or a complete journey, an isolated mount is insufficient; choose Integration or E2E from the real assembly risk.
- Do not assume the project has a real-browser runner, and do not add or upgrade one for a small number of cases.

## Integration

- Verify the cooperative result between a project-owned adapter/port/API seam and its integration resource or participant — mapping, round trip, persistence or assembly result. Calling several classes in a test does not automatically make it Integration, and asserting only that a mock was called does not prove the seam.
- When the claim involves database dialect, filesystem, protocol/driver or provider compatibility, make the test resource as close to the target technology as possible; an in-memory substitute cannot prove real provider semantics.
- For an uncontrollable third-party dependency, a controlled response/test double can verify how this system handles that response, but the conclusion is limited to what the substitute actually verified; do not claim real provider interop.
- Isolated temporary directories, test databases or project-owned local services are acceptable. Follow the Policy for resource lifecycle and cleanup.
- If the test is blocked by time/randomness/resources created inside the module, reuse an existing control point first. Propose a minimal seam change only when the claim is blocked and there is real benefit; do not generalise architecture for mock convenience.

## Choosing the layer

Component and integration are two seam types in the middle band with no fixed order between them. Choose by [Layer selection](test-policy.md): the seam must be the real boundary for the risk and must deterministically produce the asserted value. Move to e2e only for the cases listed there; keep the detail matrix in the fast layer.

## Mutation points

Mutate the wiring or the boundary behaviour the case claims to guard: a dropped event between parts, an adapter mapping, a contract mismatch or an assembly result that stops propagating. See [Mutation Evidence](test-policy.md) for the procedure and scope; record results with the template in [Completion criteria](../SKILL.md). A red unit test for the same defect does not replace a middle-layer check when the risk lives in the wiring.
