# Antigravity tool mapping

`pepper-me-feedback` is written for Claude Code. On Antigravity these parts resolve differently.

## Asking questions

Use the plain-text fallback in Round mechanics in `references/settings.md`: numbered questions, lettered options, recommended option marked. If your session exposes `ask_question` or another structured question tool with options, you may use it with the same options.

## Sending email

Assume there is no mail tool. Use the `mailto:` link in section 6 of `SKILL.md`, opened with the system opener (`open`, `xdg-open` or `start`). If your session does expose a mail tool, you may use it. Say "link opened" and not "sent" unless a tool reported the send.

## Filing an issue

Use `gh` if it is installed and signed in. Otherwise open the prefilled issue URL. If you can't open links, print the URL.
