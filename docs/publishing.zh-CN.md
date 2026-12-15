# 发布指南

仓库公开地址为 `https://github.com/neobuilding/neobuilding-skills`。三个发布渠道都消费同一份 `skills/<name>/SKILL.md`，请保持该布局。

## 1. skills.sh

skills.sh 基于 GitHub 收录，没有单独的提交表单。

1. 把技能文件推送到公开仓库的 `main` 分支。
2. 先只读验证发现结果：

   ```bash
   npx skills add neobuilding/neobuilding-skills --list
   ```

3. 安装一次以触发收录：

   ```bash
   npx skills add neobuilding/neobuilding-skills --skill test-case-craft
   ```

   社区资料称首次安装会触发仓库被目录收录，但 CLI 官方文档并未承诺该机制；发布后请实际检查收录结果。
4. 使用方项目应提交 `skills-lock.json`，以便用 `npx skills update` 拉取更新。

以上步骤依据 `vercel-labs/skills` 的 README 和描述同一流程的社区技能页；目录的收录行为可能变化，若未出现条目请复查 `https://www.skills.sh`。

## 2. CodeBuddy 插件

仓库已包含 `.codebuddy-plugin/plugin.json`，技能从默认的 `skills/` 目录发现。

1. 本地校验与加载：

   ```bash
   codebuddy plugin validate <本仓库路径>
   codebuddy --plugin-dir <本仓库路径>
   ```

2. 用 `/neobuilding-skills:test-case-craft` 测试带命名空间的技能。
3. 本仓库已包含 `.codebuddy-plugin/marketplace.json`，插件条目使用文档支持的 GitHub source 形式（`{"source":"github","repo":"neobuilding/neobuilding-skills"}`），而不是相对路径——因为插件带有本地 `skills/` 文件。添加市场并安装：

   ```text
   /plugin marketplace add neobuilding/neobuilding-skills
   /plugin install neobuilding-skills@neobuilding-marketplace
   ```

   条目设置 `strict: true`，因此插件目录必须含 `plugin.json`（已具备）。注意：官方文档分别把 `plugin.json` 与 `marketplace.json` 放在 `.codebuddy-plugin/`，但未明确说明两者同仓同目录共存；若本地校验异常，可把市场拆到独立仓库，并用 GitHub source 指回本仓库。

## 3. WorkBuddy

- **GitHub 自发**：上面的 `npx skills add` 路径在同一生态内可用；README 中保留安装命令即可。
- **官方市场**：在 WorkBuddy 客户端找到「创建 / 发布技能」入口，按客户端流程提交。作者侧审核细则未完全公开，以客户端和官方公告为准；用户安装时会做安全扫描。第三方资料称付费技能审核约 7 个工作日，此为非官方信息。
- **第三方目录**：部分社区目录接受邮件提交仓库链接（例如独立站点 `workbuddyskill.com` 的 `submit@workbuddyskill.com`，并非官方市场），提交前请核对当前地址。
- **企业分发**：管理员可在「企业控制台 > AI 资源管理 > 技能管理」上传技能；企业上传的技能需通过安全扫描和策略配置后生效。

## 4. 验收用例

每个技能的验收用例位于 `evals/<skill-name>/evals.json`，在 `skills/<name>/` 之外。维护用的评估数据、判定标准和 fixture 都应放在技能目录之外：`npx skills add`（vercel-labs/skills v1.9.0）会递归复制被发现技能目录中的全部文件，仅排除 `metadata.json`、`.git`、`__pycache__` 和 `__pypackages__`。`--skill` 只选择安装哪些技能，不筛选技能内部文件。

`skill-creator` 默认查找 `<skill>/evals/evals.json`。在本仓库使用时，请显式传入具体的用例路径，例如 `evals/test-case-craft/evals.json`。按 skill-creator 的标准做法，运行 `with_skill/` 与所需的 baseline：常驻 baseline 是 `without_skill/`，改动前验证时再快照旧版为 `old_skill/`（不随提交分发）。它们使用相同 prompt 和文件、同一套 expectations 评分，并在 `benchmark.json` 中汇总。各运行应读取脱敏清单（只含 id/prompt/files），而不是含评分标准的 `evals.json`，避免无 Skill baseline 看到策略提示。本套件有两份清单：`eval-prompts.json` 是已记录那一轮使用的版本，每条 prompt 开头带 `(mode / layer / scope)` 标签；`eval-prompts-clean.json` 是相同 22 个 id/files、但去掉该标签的版本。新一轮重跑应使用 `eval-prompts-clean.json`，避免标签把答案递给无 Skill 轨。结果位于 `evals/<skill-name>-workspace/iteration-N/`，fixture 位于 `evals/<skill-name>/files/` 与 `evals/<skill-name>/fixtures/`。`iteration-N/` 下的运行产物与原始变异输出被 gitignore；当前保留的记录是 `evals/<skill-name>-workspace/summary.md`。这些是维护者产物，不是随仓库分发的测试运行器。

## 发布前检查

- 每个 `SKILL.md` 的 `name` 必须与所在目录名一致。
- 确认 `npx skills add neobuilding/neobuilding-skills --list` 列出全部预期技能。
- 验收用例与 fixture 不得放入 `skills/<name>/`；原因见第 4 节。
- 在测试项目里真实安装一次后提交 `skills-lock.json`。
