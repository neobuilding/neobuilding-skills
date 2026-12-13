# test-case-craft evaluation summary

Current run: `iteration-1/` only. Older iterations were removed. `.gitignore` keeps this summary, root `benchmark.md`/`benchmark.json`, the two small reproducible scripts and `mutation-evidence/report.md`; bulky per-run artifacts stay local.

## Result

- with_skill: 89.1% pass rate
- without_skill: 40.1% pass rate
- delta: +0.49

Both arms were graded by the **same automated keyword heuristic** (`grade_current.py`), so the comparison is internally consistent. It is indicative only: one run per arm, no LLM grader, no variance control. Do not treat the delta as a release-quality benchmark.

## Scope

- 22 evals / 132 expectations, re-run from scratch against the current `evals/test-case-craft/evals.json`.
- Fixtures: `evals/test-case-craft/files/` (unit, guard and one thin assembly layer). Evals 14/16/19/20 reference those files via `files`.
- Mutation evidence: `mutation-evidence/` holds evaluator-executed M1-M4 runs (baseline green, mutant red, restored green). Those runs are not blind skill runs; evals 14/19/20 still record `unverified` in their with_skill arm because executors had no shell.

## Known limitations

- Token counts are null; only wall-clock duration was reported by the execution notifications.
- Baseline and skill arms use one run each; three runs per arm would be needed for variance claims.
- Keyword grading under-weights paraphrase; replace with LLM grading before any release decision.

## Artefacts

- Kept in repo (not ignored): `summary.md`, `benchmark.md`, `benchmark.json`, `grade_current.py`, `run_mutations.ps1`, `mutation-evidence/report.md`
- Local only: `iteration-1/review.html`, `iteration-1/eval-NN/{with_skill,without_skill}/run-1/{outputs,grading.json,timing.json}`, raw mutation outputs
