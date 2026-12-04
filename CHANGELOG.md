# Changelog

## 0.11.3 - 2026-12-04

- `pepper-me` prints the full brief as a chat message before the approve question, even when the brief is saved to a file (#85). A file write or tool output does not count. Before, the approve card could show with no brief in view.
- The approve question carries a 3 to 4 line brief summary, and the full brief in the "Approve and start" `preview` field. Agents with no `preview` field skip that part. The question box can cover the chat, so the brief must show inside it.

## 0.11.2 - 2026-11-30

- `pepper-me-chat` has task types for non-coding work (#76): campaign, research brief, deck, hire, purchase and decision memo. New file `skills/pepper-me-chat/references/task-types.md`. Each type asks who it is for, what done looks like, budget, deadline and who approves, plus its own questions. They are called task types, not presets, so they do not clash with the `quick`, `standard`, `deep` and `audit` config presets.
- Hire keeps candidate details out of saved briefs. Purchase leaves the buying to the agent's own approval step.

## 0.11.1 - 2026-11-30

- `pepper-me-chat` handles recurring and scheduled work (#75). It asks how often, what done looks like each run and what needs approval, saves the brief with `recurring: true` and an "Each run" list, and reads the saved brief on later runs instead of asking again. The saved brief grants no approval for sending, paying, signing or deleting.
- If the user never answers the kickoff questions, `pepper-me-chat` writes the brief with assumptions marked and waits. It never starts the task without approval (#74).

## 0.11.0 - 2026-11-30

- New skill `pepper-me-chat` (#73) for always-on personal agents and chats with no project folder. Type `pepper chat`. It reflects, asks up to 3 questions per message (cards if the app has them, otherwise numbered options), writes a short brief to the agent's memory or files, and starts only after approval. It never counts as approval for sending, paying, signing or deleting.
- `pepper-me` is unchanged. The new skill has no config file and does not read `references/shared.md`.
- `pepper-me-chat` is listed in `.muse-plugin/plugin.json` and `GEMINI.md`.

## 0.10.0 - 2026-11-30

- `pepper me init` now keeps briefs out of git (#78). New step 11 appends `.pepper-me/*` and `!.pepper-me/config.json` to `.gitignore`, so only the config is tracked. It adds only missing lines and never edits the rest of the file. It skips when `brief.save` is `false`, when `brief.path` is outside `.pepper-me/`, outside a git repo, and when `.gitignore` already ignores the `.pepper-me` folder or its contents. It also runs when init finds nothing else to update, and it tells you if briefs are already tracked.
- New `init.update_gitignore` key: `auto` (default) adds the lines, `ask` asks first ("No, commit briefs too" saves `never`), `never` skips. Updated in `SKILL.md`, `config.example.json`, the README and the site. Steps 11 to 13 are now 12 to 14.

## 0.9.0 - 2026-11-28

- Breaking: the project folder is now `.pepper-me/`, not `.pepper/` (#61). The brief defaults to `.pepper-me/brief.md` and the project config is `.pepper-me/config.json`. Pepper Me no longer reads `.pepper/config.json`, so move your settings: `mv .pepper .pepper-me`.
- `pepper me init` offers to do that move when it finds `.pepper/` and no `.pepper-me/`. It asks first and never moves without a yes.
- Updated in the three skills, `config.example.json`, both `references/shared.md` copies, `references/settings.md`, the README and the site. `~/.pepper-me/config.json` is unchanged.

## 0.8.0 - 2026-11-28

- `pepper me init` now asks how to configure pepper me (#56). Step 11 offers three paths: a default setup (writes nothing), a template (`quick`, `standard`, `deep` or `audit`), or a short wizard for heat, rigor, tone and other-session lookup. It saves only the settings the run settled, never the full example file, and shows the file or diff first. It writes only after you approve. An existing config keeps all its keys.

## 0.7.1 - 2026-11-28

- Muse Code support (#38). New manifest `.muse-plugin/plugin.json` and `.muse-plugin/marketplace.json`, installed with `muse plugins install ./` then `muse plugins approve pepper-me`. The Muse manifest layout is not in the official Muse Code docs. It follows obra/superpowers, and the install commands are named in the Muse Code changelog.
- All three skills ship `references/muse-tools.md`. It maps question asking (`request_user_input`), the agent file (`AGENTS.md` first, then `CLAUDE.md`), other-session lookup (Claude Code only) and subagents (tool name not documented).
- The Muse manifests are listed in `.version-bump.json`.

## 0.7.0 - 2026-11-28

- New skill `pepper-me-feedback` (#53). Type `pepper me feedback` to send feedback on Pepper Me from inside your agent. It picks one of three routes: change your settings (project `.pepper/config.json` or `~/.pepper-me/config.json`), open a GitHub issue on `ron-myers/pepper-me`, or send an email to ron@fritterfactory.com.
- Nothing is written or sent until you confirm on a card, and you can switch routes there. Issues and emails carry only the feedback text, the Pepper Me version and the agent name. The brief, `PROJECT.md` and code go out only if you opt in.
- Without `gh`, it opens a prefilled issue URL. Without a mail tool, it opens a prefilled `mailto:` link.
- The `pepper-me` description now says it is not for `pepper me feedback`.
- The new skill ships tool notes for each non-Claude agent in `skills/pepper-me-feedback/references/`.

## 0.6.6 - 2026-11-28

- Hermes Agent support (#37). New root `plugin.json` in the Agent Plugins v1 portable format, which Hermes loads without Python. Install with `hermes plugins install ron-myers/pepper-me --enable`. Hermes finds the skills in `skills/` itself, so the manifest has no `skills` field.
- Both skills ship `references/hermes-tools.md`. It maps question asking (`clarify`), the agent file (`.hermes.md`, `AGENTS.override.md`, then `AGENTS.md`), other-session lookup (Claude Code only) and subagents (`delegate_task`).
- The root `plugin.json` is listed in `.version-bump.json`.

## 0.6.5 - 2026-11-28

- Qwen Code support (#36). New manifest `qwen-extension.json`, installed with `qwen extensions install ron-myers/pepper-me`. Skills are auto-discovered from `skills/`.
- Both skills ship `references/qwen-tools.md`. It maps question asking (`ask_user_question`), the agent file (`QWEN.md`, or `AGENTS.md` through `context.fileName`), other-session lookup (Claude Code only) and subagents (`agent`).
- The Qwen manifest is listed in `.version-bump.json`.

## 0.6.4 - 2026-11-28

- Pi support (#35). New root `package.json` with a `pi.skills` entry pointing at `./skills`, installed with `pi install git:github.com/ron-myers/pepper-me`.
- Both skills ship `references/pi-tools.md`. It maps question asking (plain-text fallback), the agent file (`AGENTS.md`), other-session lookup (Claude Code only) and subagents (none built in).
- `package.json` is listed in `.version-bump.json`.

## 0.5.7 - 2026-11-28

## 0.6.3 - 2026-11-28

- OpenCode support (#34). OpenCode has no plugin manifest for skills, so there is no new manifest. Clone the repo and add its `skills/` folder to the `skills` array in `opencode.json`.
- Both skills ship `references/opencode-tools.md`. It maps question asking (`question`), the agent file (`AGENTS.md`), other-session lookup (Claude Code only) and subagents (`subagent`).

## 0.5.6 - 2026-11-28

## 0.6.2 - 2026-11-28

- Kimi Code support (#33). New manifest `.kimi-plugin/plugin.json`, installed in a session with `/plugins install https://github.com/ron-myers/pepper-me`. It points at `./skills/`.
- Both skills ship `references/kimi-tools.md`. It maps question asking (`AskUserQuestion`), the agent file (`AGENTS.md`), other-session lookup (Claude Code only) and subagents (`Agent`).
- The Kimi manifest is listed in `.version-bump.json`.

## 0.5.5 - 2026-11-28

## 0.6.1 - 2026-11-28

- Grok Build CLI support (#32). New manifest `.grok-plugin/plugin.json`, installed with `grok plugin install ron-myers/pepper-me --trust`. It points at `./skills/`.
- Both skills ship `references/grok-tools.md`. It maps question asking (`ask_user_question`), the agent file (`AGENTS.md`), other-session lookup (Claude Code only) and subagents (`spawn_subagent`).
- The Grok manifest is listed in `.version-bump.json`.

## 0.6.0 - 2026-11-28

- New setting `default_rigor` (`gentle`, `firm`, `relentless`, default `firm`) in both skills. It sets how hard the interview presses on each answer. `firm` is the old behavior.
- `default_heat` is depth only now: how many rounds and layers. It no longer carries any pressure.
- Tones `skeptic` and `candor` are wording only. They no longer carry built-in pressure. Set `default_rigor` for that.
- To keep the old `hot` behavior (the closing fail card), set `default_rigor: relentless`.
- The "What would make this fail?" closing card moved from `hot` heat to `relentless` rigor. It runs at any heat with `relentless`, and no longer runs on `hot` alone.
- New presets `quick`, `standard`, `deep` and `audit` bundle the settings below. Set `preset` or pass the name as an argument. Keys you set override a preset.
- New keys, all defaulting to the old behavior except `show_progress` (see below): `max_questions`, `answer_style` (`choice`, `open`, `mixed`), `recommend` (`always`, `sourced`, `never`), `research` (`none`, `light`, `deep`), `reflect` (`off`, `start`, `every_round`) and `show_progress`.
- `questions_per_round` also accepts `auto`.
- `ask_what_i_missed` is now `off`, `end` or `every_round`. `true` still works as `end` and `false` as `off`.
- New arguments: `quick`, `standard`, `deep`, `audit`, `gentle`, `firm`, `relentless`.
- `research: deep` (also used by the `deep` and `audit` presets) reads other sessions for that run. A config file that explicitly sets `other_sessions.enabled` to `false`, or the `no-sessions` argument, turns that off.
- `show_progress` is on by default, so each round now starts with a "Round 2 of up to 3." line. Set it to `false` to turn that off.

## 0.5.4 - 2026-11-28

- Factory Droid support (#31). New manifests `.factory-plugin/plugin.json` and `.factory-plugin/marketplace.json`, installed with `droid plugin marketplace add ron-myers/pepper-me` then `droid plugin install pepper-me@pepper-me`. Skills are auto-discovered from `skills/`.
- Both skills ship `references/droid-tools.md`. It maps question asking (plain-text fallback), the agent file (`AGENTS.md`), other-session lookup (Claude Code only) and subagents (`Task`).
- Both Droid manifests are listed in `.version-bump.json`.

## 0.5.3 - 2026-11-28

- Devin CLI support (#30). New manifest `.devin-plugin/plugin.json`, installed with `devin plugins install ron-myers/pepper-me`. Skills are auto-discovered from `skills/`.
- Both skills ship `references/devin-tools.md`. It maps question asking (plain-text fallback), the agent file (`AGENTS.md`), other-session lookup (Claude Code only) and subagents (`run_subagent`).
- `.devin-plugin/plugin.json` is listed in `.version-bump.json`.

## 0.5.2 - 2026-11-28

- Antigravity support (#29). New manifest `.antigravity-plugin/plugin.json`, installed with `agy plugin install https://github.com/ron-myers/pepper-me`. Skills are auto-discovered from `skills/`.
- Both skills ship `references/antigravity-tools.md`. It maps question asking (plain-text fallback), the agent file, other-session lookup (Claude Code only) and subagents (`invoke_subagent`).
- `.antigravity-plugin/plugin.json` is listed in `.version-bump.json`.

## 0.5.1 - 2026-11-28

- A bare `pepper me` (no task text) now treats the recent chat as the task. The questions, clarifications and options the agent raised in its last messages become the first questions of round 1, minus any the user already answered. New section 1a in `pepper-me`'s `SKILL.md`.

## 0.5.0 - 2026-11-28

- Manifests for Codex (`.codex-plugin/plugin.json`), Cursor (`.cursor-plugin/plugin.json`) and Gemini CLI (`gemini-extension.json`, `GEMINI.md`). GitHub Copilot CLI installs from the existing Claude marketplace file.
- Both skills ship `references/<agent>-tools.md` for Codex, Cursor, Gemini CLI and Copilot. They map question asking, the agent file, other-session lookup and subagents.
- `scripts/bump-version.sh` and `.version-bump.json` keep every manifest on one version.
- Other-session lookup reads Claude Code transcripts, so it is Claude Code only. The tool notes say so.

## 0.4.0 - 2026-11-27

- New setting `after_task.run` (string or `null`, default `null`) in `pepper-me`. When set, the named skill or slash command runs once the task is done and passes the "Done looks like" check. The setting is the consent, so there is no extra confirm, even for `candid-ship`, which publishes. The outcome is reported in one or two lines. A missing skill or command is skipped with a one-line note, with no substitute. If the user stops the task or the check fails, the follow-up is skipped. A mid-task brief bump runs it once, at the end.
- New arguments `after:<name>` and `no-after` override the setting for one run. `after:<name>` works even when the setting is `null`.
- Fixes #21.

## 0.3.0 - 2026-11-27

- New setting `brief.auto_start` (boolean, default `false`) in `pepper-me`. When true, the approve card is skipped: the brief is shown, saved as `status: approved`, and the task starts. Mid-task version bumps skip the card too. A hard conflict still open when the user says "go" is listed in the brief.
- New arguments `auto` and `no-auto` override the setting for one run.
- The red-flags row on approval, in both skills' `references/shared.md`, names `brief.auto_start: true` as the only exception. Fixes #20.

## 0.2.6 - 2026-11-27

- `only_projects` and `skip_projects` now have a stated rule in both skills' `references/shared.md`. Each entry matches if it appears anywhere in the project folder name (substring, case-sensitive). An empty `only_projects` reads all projects. A folder that matches both lists is skipped. An empty string entry is ignored. Fixes #15.

## 0.2.5 - 2026-11-27

- Both skills now ship `references/shared.md` with the shared defaults, tones, session rules, round mechanics and red flags. `pepper-me-init` no longer points to the `pepper-me` skill, so it works when installed alone. Each skill reads the file in section 0. If it can't be read, the skill says so and stops. Fixes #14.

## 0.2.4 - 2026-11-27

- Both skills' Fallback section covers two more failures. With no subagent tool, read at most 3 transcripts (or `max_sessions` if lower), user messages only. If the session lookup fails or returns nothing, say so in one line and continue with repo and memory only.

## 0.2.3 - 2026-11-27

- Replace nuance clauses in both skills with conditions an agent can observe. "You decide" is offered when a wrong answer can be changed in one edit.
- `pepper-me` reads at most `conflict_check.repo_files` plus README and manifests. The default list is now stated in the skill.
- The reflection and round 1 use this session, the repo and memory only. Other-session results join from round 2.
- Brief size comes from heat alone.
- `pepper-me-init` reads only the sources listed in its gather section.

## 0.2.2 - 2026-11-27

- `pepper-me` gets a red-flags table (Thought and Reality) and a standalone approval gate: do not start the task until the brief has `status: approved`.
- `pepper-me-init` points to the same red flags, with `PROJECT.md` approval as the gate.
- Sections after the stop test renumber (tone is now section 9).

## 0.2.1 - 2026-11-27

- Skill descriptions now hold triggers only ("Use when..."), so agents read the skill body instead of a workflow summary.
- Carries the rename of `pepper-init` to `pepper-me-init` (`pepper me init`), which shipped without a release.

## 0.2.0 - 2026-11-27

- Add `pepper-init` (`pepper me init`). Scans the repo, interviews you on the gaps, and writes `PROJECT.md`.
- Re-runs update the file without reopening settled decisions. Open items stay marked.
- `pepper me` now reads `PROJECT.md` first and counts it in conflict checks.

## 0.1.0 - 2026-11-27

Initial release.
