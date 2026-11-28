# Qwen Code tool mapping

Both skills are written for Claude Code. On Qwen Code these parts resolve differently.

## Asking questions

Qwen Code has an `ask_user_question` tool. Its docs show the input only in the SDK README: a `questions` array, each with `question`, `header` and `options` (`label`, `description`). Limits on option count and multi-select are not documented. Use it for the round questions, with the recommended option first. If it is missing, or you are in a subagent (regular subagents do not get it), use the plain-text fallback in Round mechanics in `shared.md`: numbered questions, lettered options, recommended option marked.

## Instructions file

Qwen Code reads `QWEN.md` by default. It reads `AGENTS.md` only if `context.fileName` in its settings lists it. When `pepper-me-init` links `PROJECT.md`, apply the normal `init.link_agent_files` rules to the files in `init.agent_files`. Then tell the user that Qwen Code will not read `AGENTS.md` until they add it to `context.fileName`, or offer to add the block to `QWEN.md` too if it exists.

## Other sessions

The transcript path `~/.claude/projects/*/*.jsonl` is a Claude Code path. It does not exist here. Leave `other_sessions.enabled` false, or say in one line that the lookup is not available and continue with repo and memory only.

## Subagents

Where a skill says "use a subagent", call the `agent` tool (named in the Qwen docs) with a `description` and the `prompt`. `subagent_type` defaults to `general-purpose`. If you have no subagent tool, follow the fallback in Other sessions in `shared.md`.
