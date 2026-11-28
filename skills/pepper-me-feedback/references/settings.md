# Settings reference

The keys the settings route may change. Every other key is out of scope for this skill.

| Key | Valid values | Default |
|---|---|---|
| `preset` | `quick`, `standard`, `deep`, `audit`, or null | null |
| `default_heat` | `mild`, `medium`, `hot` | `medium` |
| `default_rigor` | `gentle`, `firm`, `relentless` | `firm` |
| `tone` | `direct`, `candor`, `friendly`, `coach`, `exec`, `skeptic`, `consultant`, `playful` | `direct` |
| `questions_per_round` | 1 to 4, or `auto` | 4 |
| `max_questions` | a number, or null for no cap | null |
| `answer_style` | `choice`, `open`, `mixed` | `choice` |
| `recommend` | `always`, `sourced`, `never` | `always` |
| `research` | `none`, `light`, `deep` | `light` |
| `reflect` | `off`, `start`, `every_round` | `start` |
| `ask_what_i_missed` | `off`, `end`, `every_round` | `end` |
| `show_progress` | `true`, `false` | `true` |

Config files: `.pepper-me/config.json` (this project) and `~/.pepper-me/config.json` (every project). The project file wins. A file holds only the keys the user set.

## Plain-text questions

If your agent has no structured question tool, ask in plain text. Number the questions, letter the options, and mark the recommended option "(Recommended)".
