# Personal agents

Notes on always-on personal agents (Grok Bot, OpenAI Dots, Claude Duet, Meta Muse). Tracked in [#71](https://github.com/ron-myers/pepper-me/issues/71), staged as #72 to #77.

Everything here comes from each vendor's public pages, read on 2026-11-29. Each file lists what the pages say and what they do not say. The skills in this repo are written for coding sessions. The chat-first skill [`pepper-me-chat`](../../skills/pepper-me-chat/SKILL.md) ([#73](https://github.com/ron-myers/pepper-me/issues/73)) is written for these agents. We have not run it in them yet. These notes are the reference. They are not install instructions.

| Agent | Adding a skill | How it asks questions | Memory and files | Approval for send, pay, delete |
|---|---|---|---|---|
| [Grok Bot](grok-bot.md) | Save a skill from chat, or install from Connect apps. No `SKILL.md` import is documented. | Not documented. | Not documented. | Guidance only: require approval for sending, purchasing, deleting. |
| [OpenAI Dots](dots.md) | No import documented. Plugins connect in ChatGPT. Local skills need a connected computer. | Plain chat, in ChatGPT, Slack and Teams. | ChatGPT memory plus its own cloud computer. Memories cannot be edited. | Built-in confirmations. Custom rules cannot override them. |
| [Claude Duet](duet.md) | Carries over skills, memory and apps from your Claude account. | Chat. Mockups show approval buttons. | Remembers earlier chats. Files location not documented. | Shows the action and waits for approval before send, pay, sign or delete. |
| [Meta Muse](muse.md) | No import documented. | Chat bubbles. Approvals are cards. | Memory files, such as `MEMORY.md`. | A separate Sentinel agent grants permission. |

Muse Code (a coding CLI, see `skills/pepper-me/references/muse-tools.md`) is a separate entry. No page read here links it to Meta Muse.
