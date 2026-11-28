# Grok Build CLI tool mapping

Both skills are written for Claude Code. On Grok Build CLI these parts resolve differently.

## Asking questions

Grok Build CLI has an `ask_user_question` tool. Its option schema is not in the prose docs. It is in the open-source source of `xai-org/grok-build` (`ask_user_question/mod.rs`): `questions[]`, each with `question`, `options[]` (`label`, `description`) and `multi_select`. Use it for the round questions, with the recommended option first. A freeform answer comes back as "Other". The tool can be turned off with `--no-ask-user`. If it is missing or off, use the plain-text fallback in Round mechanics in `shared.md`: numbered questions, lettered options, recommended option marked.

## Instructions file

When `pepper-me-init` links `PROJECT.md` from an agent file in `init.agent_files`, on Grok Build CLI that is `AGENTS.md`, which is already in the default list. There is no `GROK.md`.

## Other sessions

The transcript path `~/.claude/projects/*/*.jsonl` is a Claude Code path. It does not exist here. Leave `other_sessions.enabled` false, or say in one line that the lookup is not available and continue with repo and memory only.

## Subagents

Where a skill says "use a subagent", call `spawn_subagent`. Its full parameter list is not documented. Without `subagent_type` it runs a `general-purpose` agent. If you have no subagent tool, or subagents are off (`--no-subagents`), follow the fallback in Other sessions in `shared.md`.
