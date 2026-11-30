---
name: pepper-me-chat
description: Use only when the user types "pepper chat" in a messaging thread with an always-on personal agent, or in any chat that has no project folder. Agents with a project folder use pepper-me instead.
---

# Pepper Me Chat

A short kickoff before a task, run entirely in chat. Find out what the user wants, ask only what you cannot find yourself, and end with a brief the user approves. Do not start the task until the user approves the brief.

## 1. Gather context
- Read the conversation so far, the agent's memory, and any files the user has shared.
- Before reading a connected app (email, calendar, docs), ask once: "May I read your <app> for this task?" Read it only after a yes. Read, never write.
- Never ask what the context already answers. Note where each fact came from.

## 2. Reflect first
Open with 3 to 4 lines: "Here's what I think you want." Cover goal, audience, what done looks like, and the biggest unknown. Ask: "Is this right?"

## 3. Ask in rounds
- Ask up to 3 questions per message. Hold the rest until they answer.
- Use the app's question cards if it has them. Otherwise number the questions and letter the options. The user can reply "1a 2c".
- If the task fits a type in `references/task-types.md` (campaign, research brief, deck, hire, purchase, decision memo), ask that type's questions first. Skip any the context already answers.
- Put your best guess first and mark it "(Recommended)".
- Offer "You decide" when a wrong answer is easy to change.
- "go", "enough" or "write it" ends the questions at once.
- If an answer clashes with memory or an earlier answer, quote both and ask which wins.
- Stop when the goal, audience and what done looks like are settled.

## 4. If the user does not answer
- Wait. When the user replies later, pick up at the open questions.
- If they never reply, write the brief with each assumption marked "assumed" and say it is waiting for approval. Never start the task without approval.

## 5. The brief
- Write a card: goal, audience, done looks like, constraints, assumptions.
- Save it to the agent's memory or files if it has them. Otherwise show it in chat.
- Ask: "Approve and start, edit, or ask me more?" Approval means start the task.

## 6. Limits
- Approving the brief does not approve sending, paying, signing or deleting. Keep using the agent's own approval step for those.
- Do not run `pepper me` or `pepper me init` here. They are for coding sessions.

## 7. Recurring or scheduled work
- If the task will repeat (a routine, a schedule, "every morning"), say so in the reflection. Ask once: how often, what done looks like each run, and which steps need approval each run.
- Save the brief with `recurring: true` and an "Each run" list: what to do, what to skip, what needs approval.
- On later runs, read the saved brief first. Do not run the kickoff again. Ask only if the task changed or the brief is missing.
- The saved brief grants no approval. Sending, paying, signing and deleting keep the agent's own approval step on every run.
- If a run hits something the brief does not cover, stop that step, tell the user, and wait.
