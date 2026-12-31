---
name: learn-tasteful
description: Record a user's taste corrections as rules with reasons in DESIGN.md. Use at the end of a session after the user accepted, rejected, or edited UI. Propose first; write only what they approve.
---

# learn-tasteful

Every correction is taste the next agent will not have unless it is written down.

This skill writes rules. It does not restyle components on its own.

The idea of turning session corrections into rules with reasons is shared with Emil Kowalski's learn-taste skill (MIT). This file is original tasteful-ui wording and workflow. Install Emil's skill too if the project already uses it:

```bash
npx skills add emilkowalski/skills
```

## Rules

1. Only record taste the user expressed: a spoken correction, a silent edit, a revert, or a confirmed non-obvious choice.
2. Do not invent a why. If they gave none, mark the why as inferred and ask.
3. Propose, then stop. Write only approved rules.
4. Prefer a check (token, test, lint) when a violation is mechanical. Keep a one-line rule so the reason survives.
5. Write for an agent who was not in the room. Name the component class, the token, the value.

## Collect

Read the session. Capture:

- What you shipped
- What the user wanted instead
- Their words, if any
- Whether a fresh agent would repeat the mistake on a different screen

Skip one-off copy ("the headline should say Pricing") and plain bugs.

## Write shape

Put approved rules in `DESIGN.md` at the repo root:

```md
## Motion

- **Hold-to-delete fills for 600ms and drains on early release.**
  Why: a destructive click is too cheap; the hold is the confirmation.
  <!-- 2026-12-31: "don't make delete a single click" -->
```

If `AGENTS.md` or `CLAUDE.md` does not point at `DESIGN.md`, propose this line: `Before building or changing UI, read DESIGN.md.`

## Report, then wait

Show a table: quote, rule, why, where. List inferred whys as questions. Close with: approve the numbers you want written.

If the session had no taste corrections, say so in one line.
