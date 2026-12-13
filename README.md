# neobuilding-skills

Reusable AI agent skills by neobuilding. Installable with [`npx skills`](https://github.com/vercel-labs/skills) and loadable as a CodeBuddy plugin.

[![skills.sh](https://www.skills.sh/b/neobuilding/neobuilding-skills)](https://www.skills.sh/neobuilding/neobuilding-skills)

[简体中文](README.zh-CN.md)

## Skills

| Skill | Description |
| --- | --- |
| `test-case-craft` | Requirement-driven test case design, layer selection, assertion audits, and mutation checks. |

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

The routing table in `SKILL.md` names companion skills (`tdd`, `webapp-testing`, `codebase-design`) that are not bundled here. If they are not installed in your environment, treat those handoffs as guidance rather than executable steps.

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
│       └── iteration-N/     # with_skill / without_skill runs and grades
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

## Publishing

See [docs/publishing.md](docs/publishing.md) for skills.sh, CodeBuddy, and WorkBuddy publishing steps.

## License

[MIT](LICENSE)
