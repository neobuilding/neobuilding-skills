# neobuilding-skills

neobuilding 维护的可复用 AI agent 技能集合，可通过 [`npx skills`](https://github.com/vercel-labs/skills) 安装，也可作为 CodeBuddy 插件加载。

[![skills.sh](https://www.skills.sh/b/neobuilding/neobuilding-skills)](https://www.skills.sh/neobuilding/neobuilding-skills)

[English](README.md)

## 技能列表

| 技能 | 说明 |
| --- | --- |
| `test-case-craft` | 需求驱动的用例设计、测试分层、断言审查与变异验证。 |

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

`SKILL.md` 的路由表提到配套技能（`tdd`、`webapp-testing`、`codebase-design`），本仓库不包含它们。若你的环境未安装这些技能，请把相应交接当作指引而非可执行步骤。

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
├── .codebuddy-plugin/
│   ├── marketplace.json
│   └── plugin.json
├── LICENSE
└── docs/
    └── publishing.zh-CN.md
```

新增技能只需创建 `skills/<skill-name>/SKILL.md`，frontmatter 至少包含 `name`（必须与目录名一致）和 `description`；已有安装命令无需改动。

## 发布

skills.sh、CodeBuddy、WorkBuddy 的发布步骤见 [docs/publishing.zh-CN.md](docs/publishing.zh-CN.md)。

## 许可证

[MIT](LICENSE)
