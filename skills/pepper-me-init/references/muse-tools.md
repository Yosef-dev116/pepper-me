# Muse Code tool mapping

These skills are written for Claude Code. On Muse Code these parts resolve differently.

## Asking questions

Muse Code has a `request_user_input` tool. Its docs say it asks one to three questions, each with a few options, single or multi-select, plus an optional free-text note. The parameter names are not documented. Use it for the round questions, with the recommended option first, and keep each call to three questions. If it is missing, or you are in a subagent, use the plain-text fallback in Round mechanics in `shared.md`: numbered questions, lettered options, recommended option marked.

## Instructions file

At each directory level (Muse Code docs, configuration page), Muse Code reads the first file that exists in this order: `AGENTS.md`, `CLAUDE.md`, `.agents/AGENTS.md`, `.claude/CLAUDE.md`. When `pepper-me-init` links `PROJECT.md`, apply the normal `init.link_agent_files` rules to the files in `init.agent_files`. If a directory has `AGENTS.md`, Muse Code will not read `CLAUDE.md` there, so link `AGENTS.md`.

## Other sessions

The transcript path `~/.claude/projects/*/*.jsonl` is a Claude Code path. It does not exist here. Muse Code can message its own named peer sessions (Muse Code docs, session messaging page), but that is not a way to read past answers, so it is not used. Leave `other_sessions.enabled` false, or say in one line that the lookup is not available and continue with repo and memory only.

## Subagents

Muse Code has native subagent tools. Their names are not documented. Use the one your session exposes, give it a clear goal and the context it lacks, and leave `subagent_type` at its default (`general-purpose`). If you have no subagent tool, follow the fallback in Other sessions in `shared.md`.

## Install

The Muse manifest layout (`.muse-plugin/plugin.json`, `marketplace.json`) is not in the official Muse Code docs. It follows the layout of obra/superpowers. The commands `muse plugins install` and `muse plugins approve` are named in the Muse Code changelog. Clone the repo, run `muse plugins install ./` in it, then `muse plugins approve pepper-me`.
