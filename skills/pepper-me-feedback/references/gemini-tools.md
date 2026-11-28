# Gemini CLI tool mapping

`pepper-me-feedback` is written for Claude Code. On Gemini CLI these parts resolve differently.

## Asking questions

Use `ask_user`. It takes the place of AskUserQuestion. Keep the same options, with the recommended one first.

## Sending email

Assume there is no mail tool. Use the `mailto:` link in section 6 of `SKILL.md`, opened with the system opener (`open`, `xdg-open` or `start`). If your session does expose a mail tool, you may use it. Say "link opened" and not "sent" unless a tool reported the send.

## Filing an issue

Use `gh` if it is installed and signed in. Otherwise open the prefilled issue URL. If you can't open links, print the URL.
