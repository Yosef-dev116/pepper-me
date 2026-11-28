# OpenCode tool mapping

Both skills are written for Claude Code. On OpenCode these parts resolve differently.

## Install

OpenCode has no manifest that points at a skills folder. It reads `SKILL.md` folders from the places its docs list, and from the `skills` array in `opencode.json`. Clone this repo, then add its `skills/` folder to that array with an absolute path. This follows the OpenCode 2.x docs (`skills` array, as in `opencode.ai/docs/config`). Older 1.x versions may use a different key; that is not documented here.

## Asking questions

OpenCode has a `question` tool. Its docs say each question has a short header, a prompt and choices, `multiple` allows more than one answer, and a free-form answer is always available. The exact field names are not documented. Use it for the round questions if it takes choices in your session, with the recommended option first. Otherwise use the plain-text fallback in Round mechanics in `shared.md`: numbered questions, lettered options, recommended option marked.

## Instructions file

When `pepper-me-init` links `PROJECT.md` from an agent file in `init.agent_files`, on OpenCode that is `AGENTS.md`, which is already in the default list. OpenCode falls back to `CLAUDE.md` in a directory that has no `AGENTS.md`.

## Other sessions

The transcript path `~/.claude/projects/*/*.jsonl` is a Claude Code path. It does not exist here. Leave `other_sessions.enabled` false, or say in one line that the lookup is not available and continue with repo and memory only.

## Subagents

Where a skill says "use a subagent", call the `subagent` tool with an agent ID, a short `description` and the `prompt`. It runs in the background and returns a `sessionID`. The parameter schema is not documented. Older OpenCode versions call this tool `task` with a `subagent_type` (named in the superpowers install notes, not in the official pages). If you have no subagent tool, follow the fallback in Other sessions in `shared.md`.
