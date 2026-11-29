---
name: Pepper Me
description: Two voices on one page. The user shouts in giant condensed type; the agent answers small, in monospace. Black ink, white stock, one hot red, hairline rules.
colors:
  paper: "#fafaf7"
  ink: "#0b0b0b"
  muted-ink: "#55524b"
  hairline: "#cfcdc4"
  cell: "#f1f0ea"
  hot-red: "#c93418"
  on-hot-red: "#ffffff"
  focus-blue: "#0b3d91"
  night-paper: "#0b0b0c"
  night-ink: "#f2f0e8"
  night-muted-ink: "#a9a69c"
  night-hairline: "#2e2e31"
  night-cell: "#131315"
  night-hot-red: "#ff6a45"
  night-on-hot-red: "#0b0b0c"
  night-focus-yellow: "#ffd84a"
  code-ground: "#0b0b0b"
  code-text: "#f2f0e8"
  code-rule: "#3a3a3d"
  code-muted: "#b8b5aa"
  code-focus-yellow: "#ffd84a"
typography:
  display:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(3.35rem, 12.5vw, 10.5rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 6.5vw, 5rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.005em"
  title:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(1.9rem, 2.8vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  none: "0px"
  dot: "50%"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.25rem"
  lg: "2.5rem"
  xl: "6rem"
components:
  button-copy:
    backgroundColor: "{colors.hot-red}"
    textColor: "{colors.on-hot-red}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.1rem"
    height: "2.75rem"
    typography: "{typography.label}"
  button-copy-done:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-replay:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.1rem"
    height: "2.75rem"
  button-replay-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.25rem 1.25rem 1.4rem"
  panel-hover:
    backgroundColor: "{colors.cell}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.9rem"
    typography: "{typography.label}"
  chip-recommended:
    backgroundColor: "{colors.hot-red}"
    textColor: "{colors.on-hot-red}"
  code-block:
    backgroundColor: "{colors.code-ground}"
    textColor: "{colors.code-text}"
    rounded: "{rounded.none}"
    padding: "1rem 1.15rem"
  size-toggle-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    height: "2.75rem"
  agent-cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.9rem"
    height: "2.75rem"
  agent-cell-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  sheet-card:
    backgroundColor: "{colors.cell}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.5rem 1.4rem"
---

# Design System: Pepper Me

<!-- impeccable:design-map -->
Name: Pepper Me
Colors: primary: hot-red #c93418; tertiary: code-focus-yellow #ffd84a; neutral: paper #fafaf7; primary: night-hot-red #ff6a45; neutral: ink #0b0b0b; neutral: muted-ink #55524b (+5 more in the sidecar)
Fonts: Anton (display, headline, title); Hanken Grotesk (body); JetBrains Mono (label)
Spacing: xs 0.5rem, sm 1rem, md 1.25rem, lg 2.5rem, xl 6rem
Radius: none 0px, dot 50%
North Star: "Two Voices"
Rules:
- The One Red Rule. Red marks the one thing to act on or notice in a region: the recommended answer, the primary action, the heat.
- The Ink Rule. Strong structure is 1px full-strength ink; soft structure is 1px Hairline.
- The Volume Rule. Size is the speaker.
- The One Weight Rule. Anton is used at 400 only, uppercase, with balanced wrapping.
- The No Shadow Rule. Nothing floats.
Don't:
- Don't add shadows, gradients, rounded corners, glass or tinted fills; the world is flat ink on paper.
- Don't return to the comic-page language (halftone dots, thick keylines, process colors, panel-title bands) this system replaced.
- Don't set the agent in the display face or bold and lowercase Anton.
- Don't use red for decoration, large areas, or text on body copy.
- Don't use a centred hero over a row of identical feature cards; the hero is the two-sentence stage with the agent reply beside the install.
Do:
- Do let scale carry hierarchy: Anton uppercase for assertions, mono for the agent, Hanken for reading.
- Do build structure from 1px ink or hairline rules and shared cell borders.
- Do keep one Hot Red filled object per region and let it mean "the answer" or "the action".
- Do keep 2.75rem minimum hit areas, a 3px offset focus ring (Focus Blue / Focus Yellow), and reduced-motion fallbacks that show everything.
- Do keep copy in a plain, short, mono-friendly voice and design for light and dark together.
Full: .impeccable/design-full.md (read a section when you need its detail)
