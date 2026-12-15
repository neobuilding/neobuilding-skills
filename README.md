# neobuilding-skills

Reusable AI agent skills by neobuilding. Installable with [`npx skills`](https://github.com/vercel-labs/skills) and loadable as a CodeBuddy plugin.

[![skills.sh](https://www.skills.sh/b/neobuilding/neobuilding-skills)](https://www.skills.sh/neobuilding/neobuilding-skills)

[简体中文](README.zh-CN.md)

## Skills

| Skill | Description |
| --- | --- |
| `test-case-craft` | Test-case design, authoring, and review from requirements, risks, defects, incidents, and approved contracts; test-layer selection, assertion audits, and mutation evidence. |

## Install

Requires Node.js 22.20 or later. Run from your project directory.

```bash
# Install every skill in this repository
npx skills add neobuilding/neobuilding-skills

# Install one skill
npx skills add neobuilding/neobuilding-skills --skill test-case-craft

# Preview without installing (read-only)
npx skills add neobuilding/neobuilding-skills --list
```

Project installs land in `.agents/skills/<name>` and are recorded in `skills-lock.json`. Commit the lockfile so the same skills can be restored with `npx skills install`.

`test-case-craft` is self-contained for test-case design, layer selection, authoring, audit, and evidence assessment. These responsibilities do not require companion skills from outside this repository.

## CodeBuddy plugin

```bash
codebuddy plugin validate <path-to-this-repo>
codebuddy --plugin-dir <path-to-this-repo>
```

The plugin is named `neobuilding-skills`; its skills are namespaced as `/neobuilding-skills:test-case-craft`. A marketplace manifest is also provided (`neobuilding-marketplace`):

```text
/plugin marketplace add neobuilding/neobuilding-skills
/plugin install neobuilding-skills@neobuilding-marketplace
```

See [docs/publishing.md](docs/publishing.md) for details and caveats.

## Repository layout

```text
.
├── skills/
│   └── <skill-name>/
│       ├── SKILL.md
│       └── ...              # optional scripts/, references/, assets/
├── evals/
│   ├── <skill-name>/
│   │   ├── evals.json       # maintainer-only acceptance cases; not installed
│   │   └── files/           # executable fixtures and mutation candidates
│   └── <skill-name>-workspace/
│       └── iteration-N/     # with_skill / without_skill / old_skill runs and grades
├── .codebuddy-plugin/
│   ├── marketplace.json
│   └── plugin.json
├── LICENSE
└── docs/
    └── publishing.md
```

To add a skill, create `skills/<skill-name>/SKILL.md` with YAML frontmatter (`name` must equal the directory name, plus a `description`). Existing install commands do not change.

## Evaluation cases

Each skill's acceptance cases live in `evals/<skill-name>/evals.json`, outside `skills/`. They are kept there on purpose: `npx skills add` recursively copies everything inside an installed skill directory, so maintainer-only eval data placed there would be shipped to every user. For the install-time reason, run layout and kept records, see [docs/publishing.md](docs/publishing.md). For example, [evals/test-case-craft/evals.json](evals/test-case-craft/evals.json) is one concrete suite.

When using `skill-creator` on this repository, point it at a concrete suite path (for example `evals/test-case-craft/evals.json`). Its default lookup path is `<skill>/evals/evals.json`, which this repository deliberately does not use.

## Testing

Run evals through [skill-creator](https://www.codebuddy.ai/docs/zh/ide/User-guide/Overview) — it owns the run, grading, aggregation and review workflow. This repository only holds the suite, fixtures and records.

To run the suite, use this prompt with `skill-creator` (it will create the next iteration directory):

> Rerun the test-case-craft eval. Use the prompts from evals/test-case-craft/eval-prompts-clean.json, grade against the expectations in evals/test-case-craft/evals.json, and write results into a new iteration directory under evals/test-case-craft-workspace.

Two repository-specific facts:

- `eval-prompts-clean.json` contains only `id`, `prompt` and `files`. Mode/layer/scope labels and `evals.json` notes are kept out of the prompts so the baseline cannot see answer hints.
- This workspace's eval subagents have no shell or file writes. Mutation-proof cases are therefore graded on classification and plan, and marked `unverified` — never on claimed execution.

Generated iteration outputs are gitignored. The kept record is `evals/test-case-craft-workspace/summary.md`; see [docs/publishing.md](docs/publishing.md) for layout details.

## Publishing

See [docs/publishing.md](docs/publishing.md) for skills.sh, CodeBuddy, and WorkBuddy publishing steps.

## License

[MIT](LICENSE)
