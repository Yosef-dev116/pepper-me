# Hermes Agent tool mapping

Both skills are written for Claude Code. On Hermes Agent these parts resolve differently.

## Asking questions

Hermes Agent has a `clarify` tool. It takes a `questions` array of 1 to 5 entries. Each entry has `question`, and optionally `choices` and `multi_select`. Each question can have at most 4 choices, because Hermes always adds an "Other" row. Use it for the round questions, with the recommended option first. If it is missing, or you are in a subagent, use the plain-text fallback in Round mechanics in `shared.md`: numbered questions, lettered options, recommended option marked.

## Instructions file

Hermes Agent loads one project file per session, the first match in this order: `.hermes.md`, `AGENTS.override.md`, `AGENTS.md`, `CLAUDE.md`, `.cursorrules`. When `pepper-me-init` links `PROJECT.md`, apply the normal `init.link_agent_files` rules to the files in `init.agent_files`. If the repo has a `.hermes.md` or `AGENTS.override.md`, Hermes reads that file instead of `AGENTS.md`. Tell the user, or offer to add the block there too.

## Other sessions

The transcript path `~/.claude/projects/*/*.jsonl` is a Claude Code path. It does not exist here. Hermes has a `session_search` tool for its own past sessions, but the lookup in these skills reads Claude Code transcripts only. Leave `other_sessions.enabled` false, or say in one line that the lookup is not available and continue with repo and memory only.

## Subagents

Where a skill says "use a subagent", call the `delegate_task` tool with a `tasks` array. The fields of each task are not documented. Give each task a clear goal and the context the subagent lacks. If you have no subagent tool, follow the fallback in Other sessions in `shared.md`.

## Install

Hermes loads Pepper Me as a portable plugin from the root `plugin.json`. Skills are found in `skills/*/SKILL.md` and are named `pepper-me:pepper-me` and `pepper-me:pepper-me-init`. Portable plugins are disabled after install until you enable them, so the install command passes `--enable`.
