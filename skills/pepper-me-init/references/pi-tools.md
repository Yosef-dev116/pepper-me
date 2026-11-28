# Pi tool mapping

Both skills are written for Claude Code. On Pi these parts resolve differently.

## Asking questions

Pi's docs show no built-in question tool. Extensions can add one, but its schema is not documented. Use the plain-text fallback in Round mechanics in `shared.md`: numbered questions, lettered options, recommended option marked. If your session has a question tool that takes options, you may use it with the same options.

## Instructions file

When `pepper-me-init` links `PROJECT.md` from an agent file in `init.agent_files`, on Pi that is `AGENTS.md`, which is already in the default list. Pi also reads `CLAUDE.md`.

## Other sessions

The transcript path `~/.claude/projects/*/*.jsonl` is a Claude Code path. It does not exist here. Leave `other_sessions.enabled` false, or say in one line that the lookup is not available and continue with repo and memory only.

## Subagents

Pi has no built-in subagents. Where a skill says "use a subagent", follow the fallback in Other sessions in `shared.md`. If your session has a subagent tool from an extension, you may use it.
