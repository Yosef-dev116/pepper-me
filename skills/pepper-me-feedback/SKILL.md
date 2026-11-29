---
name: pepper-me-feedback
description: Use when the user says "pepper me feedback" or wants to give feedback on Pepper Me itself, such as changing how it behaves, reporting a bug, or suggesting an idea.
---

# Pepper Me Feedback

Turn what the user says about Pepper Me into one of three actions: change their settings, open a GitHub issue, or send an email. Suggest a route, show the draft, and act only after the user confirms.

This skill is about Pepper Me, not the user's current task. Do not start any other task here.

## 0. Load context

1. If you are not Claude Code, read `references/<agent>-tools.md` next to this file for your agent (`codex`, `cursor`, `gemini`, `copilot`, `antigravity`, `devin`, `droid`). It says how to ask questions and what is unavailable.
2. Read `references/settings.md` next to this file. It lists every setting this skill may change, with valid values and defaults.
3. Find the Pepper Me version in the plugin manifest (`.claude-plugin/plugin.json`, or the manifest for your agent) at the root of the Pepper Me install. If you can't find it, use `unknown`.
4. Note your agent name, such as `Claude Code`.

## 1. Get the feedback

- If the user wrote feedback after the trigger, use it.
- If they wrote only `pepper me feedback`, ask one open question: "What's your feedback on Pepper Me?" Ask nothing else first.
- If the feedback is too vague to act on, ask one follow-up. Never ask more than one.

## 2. Pick a route

Pick the best fit and say why in one line.

| Route | Use when | Example |
|---|---|---|
| Settings | The user wants Pepper Me to behave differently for them | "Stop asking so many questions." |
| GitHub issue | A bug, an idea, or a change to Pepper Me itself | "It crashed on round 2." |
| Email | The user prefers email, has no GitHub, or the feedback is private | "Thanks, this saved me hours." |

If two routes fit, suggest one. Do not do both.

## 3. Draft

Build the draft for the chosen route. Do not write or send anything yet.

### Settings

- Use only keys and values listed in `references/settings.md`. Change at most 2 keys per run.
  - "Too many questions": set `questions_per_round` to 2. If it is already 2 or less, set `default_heat` to `mild`.
  - "Too harsh": set `default_rigor` to `gentle`.
  - "Too shallow": raise `default_heat` one step (`mild`, `medium`, `hot`).
  - Any other request: pick the key in `references/settings.md` that matches it and say which one in a line.
- Pick the file:
  - Feedback about this project, repo or team: `.pepper-me/config.json`.
  - Feedback about the user in general: `~/.pepper-me/config.json`.
  - If unclear, suggest the project file and let the user switch.
- If the file exists but is not valid JSON, do not write it. Say so in one line and offer the GitHub issue route.
- Write only the keys you change. Keep every other key in an existing file as it is. If the file does not exist, the draft creates it with only those keys.
- Show the draft as a diff: file path, old value, new value.
- If no setting can do what the user asked, say so in one line and offer the GitHub issue route.

### GitHub issue

- Repo: `ron-myers/pepper-me`.
- Title: one short line that names the problem or idea.
- Body: the feedback text, then `Pepper Me version: <version>` and `Agent: <agent name>`.
- Show the title and body in full.

### Email

- To: `ron@fritterfactory.com`. Subject: `Pepper Me Feedback`.
- Body: the feedback text, then `Pepper Me version: <version>` and `Agent: <agent name>`.
- Show the full message.

## 4. Privacy

- The feedback text, the Pepper Me version and the agent name are the only things an issue or email carries.
- Never include the brief, `PROJECT.md`, code, file paths, the user's name or email, or anything from other sessions unless the user opts in on the confirm card.
- If the user opts in, show exactly what you will add in the draft. Strip secrets and tokens first.
- A settings change sends nothing anywhere.

## 5. Confirm

Show the draft and ask with AskUserQuestion:

- Question: "Send this?" for an issue or email, "Apply this change?" for settings.
- Options (4 at most): the chosen action marked "(Recommended)", "Use another route", "Edit the draft", "Cancel".
- If the user picks "Use another route", ask which one in a second question, rebuild the draft for it and confirm again.
- If the user picks "Edit the draft", ask what to change. For an issue or email, offer "Add my brief and PROJECT.md" as one choice in that follow-up. Take the edit and confirm again.
- Nothing is written, sent or opened until the user picks the action. No answer means no action.

## 6. Act

### Settings

Write the change to the file. Show the new value in one line.

### GitHub issue

1. Run `gh auth status`. If `gh` is installed and signed in, write the body to a temp file and run `gh issue create --repo ron-myers/pepper-me --title "<title>" --body-file <file>`. Never put feedback text in the command line except as the quoted title. Show the issue URL.
2. If `gh` is missing or not signed in, open a prefilled link instead: `https://github.com/ron-myers/pepper-me/issues/new?title=<url-encoded title>&body=<url-encoded body>`. Use the system opener (`open`, `xdg-open` or `start`). If you can't open it, print the link. Tell the user to press Submit there.

### Email

1. If your agent has a mail tool, use it to send. Show what it reported.
2. Otherwise open a prefilled link with the system opener: `mailto:ron@fritterfactory.com?subject=Pepper%20Me%20Feedback&body=<url-encoded body>`. If the encoded link is over 1,500 characters, or you can't open it, print the address, subject and body so the user can copy them. Tell the user the email is not sent until they send it.

Never say a message was sent when you only opened a link.

## 7. Close

End with one line: what happened, and where (file path, issue URL or "link opened"). Then stop.

## Fallback

- If AskUserQuestion isn't available, ask in plain text as described in `references/settings.md`.
- If an action fails, say so in one line, show the draft, and offer the next route. Do not retry silently.
