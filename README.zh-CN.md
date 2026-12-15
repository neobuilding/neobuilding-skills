# neobuilding-skills

neobuilding 维护的可复用 AI agent 技能集合，可通过 [`npx skills`](https://github.com/vercel-labs/skills) 安装，也可作为 CodeBuddy 插件加载。

[![skills.sh](https://www.skills.sh/b/neobuilding/neobuilding-skills)](https://www.skills.sh/neobuilding/neobuilding-skills)

[English](README.md)

## 技能列表

| 技能 | 说明 |
| --- | --- |
| `test-case-craft` | 基于需求、风险、缺陷、事件和已批准契约设计、编写与审查测试用例；选择测试层级、审查断言并评估变异证据。 |

## 安装

需要 Node.js 22.20 及以上。在项目目录下执行：

```bash
# 安装仓库内全部技能
npx skills add neobuilding/neobuilding-skills

# 只安装某个技能
npx skills add neobuilding/neobuilding-skills --skill test-case-craft

# 仅预览，不安装（只读）
npx skills add neobuilding/neobuilding-skills --list
```

项目级安装会写入 `.agents/skills/<name>`，并记录到 `skills-lock.json`。建议提交该锁文件，以便他处用 `npx skills install` 还原。

`test-case-craft` 可独立完成测试用例设计、测试分层、编写、审查和证据评估；这些职责不依赖本仓库之外的配套 Skill。

## CodeBuddy 插件

```bash
codebuddy plugin validate <本仓库路径>
codebuddy --plugin-dir <本仓库路径>
```

插件名为 `neobuilding-skills`，技能命名空间为 `/neobuilding-skills:test-case-craft`。仓库同时提供插件市场 manifest（市场名 `neobuilding-marketplace`）：

```text
/plugin marketplace add neobuilding/neobuilding-skills
/plugin install neobuilding-skills@neobuilding-marketplace
```

细节与注意事项见 [docs/publishing.zh-CN.md](docs/publishing.zh-CN.md)。

## 仓库结构

```text
.
├── skills/
│   └── <skill-name>/
│       ├── SKILL.md
│       └── ...              # 可选 scripts/、references/、assets/
├── evals/
│   ├── <skill-name>/
│   │   ├── evals.json       # 仅供维护者使用的验收用例，不随安装分发
│   │   └── files/           # 可执行 fixture 与 mutation 候选
│   └── <skill-name>-workspace/
│       └── iteration-N/     # with_skill 与 baseline（无 skill / 改动前快照）的运行与评分
├── .codebuddy-plugin/
│   ├── marketplace.json
│   └── plugin.json
├── LICENSE
└── docs/
    └── publishing.zh-CN.md
```

新增技能只需创建 `skills/<skill-name>/SKILL.md`，frontmatter 至少包含 `name`（必须与目录名一致）和 `description`；已有安装命令无需改动。

## 验收用例

每个技能的验收用例位于 `evals/<skill-name>/evals.json`，在 `skills/` 之外。这样安排是因为 `npx skills add` 会递归复制被安装技能目录中的全部内容，若把维护用用例放进技能目录，就会随安装一并分发给用户。安装原因、运行目录与保留记录见 [docs/publishing.zh-CN.md](docs/publishing.zh-CN.md)。例如 [evals/test-case-craft/evals.json](evals/test-case-craft/evals.json) 是一套具体用例。

用 `skill-creator` 处理本仓库时，请显式传入具体的用例路径（例如 `evals/test-case-craft/evals.json`）。该工具默认查找 `<skill>/evals/evals.json`，而本仓库有意不采用该位置。

## 测试

eval 的运行、评分、聚合与评审都由 [skill-creator](https://www.codebuddy.ai/docs/zh/ide/User-guide/Overview) 负责；本仓库只保存用例、夹具和记录。

用下面的 prompt 调用 `skill-creator` 即可运行（由它创建下一个 iteration 目录）：

> 重跑 test-case-craft 的 eval。题目用 evals/test-case-craft/eval-prompts-clean.json，评分用 evals/test-case-craft/evals.json 里的 expectations，结果写到 evals/test-case-craft-workspace 下新的 iteration 目录。

两条本仓库特有的事实：

- `eval-prompts-clean.json` 只含 `id`、`prompt`、`files`；题面不写 mode/layer/scope 标签，`evals.json` 的 notes 也不交给执行器，避免基线看到答案线索。
- 本 workspace 的 eval 子代理无 shell、不能写文件；mutation-proof 类只按分类与计划评分并记 `unverified`，不认领未发生的执行。



生成的 iteration 输出被 gitignore；保留记录是 `evals/test-case-craft-workspace/summary.md`。布局细节见 [docs/publishing.zh-CN.md](docs/publishing.zh-CN.md)。

## 发布

skills.sh、CodeBuddy、WorkBuddy 的发布步骤见 [docs/publishing.zh-CN.md](docs/publishing.zh-CN.md)。

## 许可证

[MIT](LICENSE)
