# Kimi Code tool mapping

Both skills are written for Claude Code. On Kimi Code these parts resolve differently.

## Asking questions

Kimi Code has an `AskUserQuestion` tool. Each call takes `questions` (1 to 4). Each question has `question`, `options` (2 to 4, each with `label` and `description`), an optional `header` (up to 12 characters) and an optional `multi_select`. An "Other" option is added for you. Use it for the round questions, with the recommended option first. If it is missing, use the plain-text fallback in Round mechanics in `shared.md`: numbered questions, lettered options, recommended option marked.

## Instructions file

When `pepper-me-init` links `PROJECT.md` from an agent file in `init.agent_files`, on Kimi Code that is `AGENTS.md`, which is already in the default list.

## Other sessions

The transcript path `~/.claude/projects/*/*.jsonl` is a Claude Code path. It does not exist here. Leave `other_sessions.enabled` false, or say in one line that the lookup is not available and continue with repo and memory only.

## Subagents

Where a skill says "use a subagent", call the `Agent` tool with a short `description` and the `prompt`. `subagent_type` defaults to `coder`. The docs do not list other types. Subagents cannot start subagents. If you have no subagent tool, follow the fallback in Other sessions in `shared.md`.
