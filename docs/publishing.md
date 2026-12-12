# Publishing guide

The repository is public at `https://github.com/neobuilding/neobuilding-skills`. Keep `SKILL.md` files at `skills/<name>/SKILL.md` so all three channels below can consume the same source.

## 1. skills.sh

skills.sh is GitHub-backed: there is no separate submission form.

1. Push the skill files to the public repository on `main`.
2. Verify discovery without installing:

   ```bash
   npx skills add neobuilding/neobuilding-skills --list
   ```

3. Trigger listing by installing once:

   ```bash
   npx skills add neobuilding/neobuilding-skills --skill test-case-craft
   ```

   A community guide describes the first install as the trigger that registers the repository for the directory; the CLI documentation itself does not promise this, so verify the listing after publishing.
4. Keep `skills-lock.json` in consuming projects so updates can be pulled with `npx skills update`.

These steps are based on the `vercel-labs/skills` README and a community skill page describing the same flow; the directory's indexing behavior may change, so re-check `https://www.skills.sh` if a listing does not appear.

## 2. CodeBuddy plugin

The repository already carries `.codebuddy-plugin/plugin.json`; skills are discovered from the default `skills/` directory.

1. Validate and load locally:

   ```bash
   codebuddy plugin validate <path-to-this-repo>
   codebuddy --plugin-dir <path-to-this-repo>
   ```

2. Test the namespaced skill with `/neobuilding-skills:test-case-craft`.
3. This repository now includes `.codebuddy-plugin/marketplace.json`. Its plugin entry uses the documented GitHub source form (`{"source":"github","repo":"neobuilding/neobuilding-skills"}`) instead of a relative path, because the plugin contains local `skills/` files. Add the marketplace and install:

   ```text
   /plugin marketplace add neobuilding/neobuilding-skills
   /plugin install neobuilding-skills@neobuilding-marketplace
   ```

   The entry sets `strict: true`, so the plugin directory must contain `plugin.json` (it does). Note: the official docs place `plugin.json` and `marketplace.json` in `.codebuddy-plugin/` separately but do not explicitly cover co-locating them in one repository; if local validation fails, move the marketplace to a dedicated repository and point its GitHub source back here.

## 3. WorkBuddy

- **GitHub self-publish**: the `npx skills add` path above works in the same ecosystem; document the command in the README so users can install directly.
- **Official marketplace**: open the WorkBuddy client and use the in-client **Create / Publish Skill** entry. Author-side review rules are not fully published; follow the client flow and official announcements. Installed marketplace skills go through a security scan. Third-party sources report about seven working days for paid-skill review, but treat that as unofficial.
- **Third-party directories**: some community catalogs accept a repository link by email (for example `submit@workbuddyskill.com`, run by an independent site, not the official marketplace). Verify the current address before submitting.
- **Enterprise distribution**: administrators can upload skills in **Console > AI resource management > Skill management**; enterprise-uploaded skills require a security scan and policy configuration before they take effect.

## Before any release

- Keep the `name` in each `SKILL.md` identical to its directory name.
- Confirm `npx skills add neobuilding/neobuilding-skills --list` shows every intended skill.
- Commit `skills-lock.json` from a test project after a real install.
