# DESIGN.md

Taste rules for this repo. Agents read this before building or changing UI.

tasteful-ui uses its own judgment. Neighbouring skills can direct a page; they do not replace these rules.

## Shape

- **Controls are 32px capsules, circular icon buttons, and pill segmented tracks.**
  Why: one shape system lets Stock vs Tasteful comparisons stay honest and keeps hit targets consistent.

## Motion

- **Press springs, liquid tabs, and hold fills skip or snap under reduced motion.**
  Why: the task must still complete when motion is unwelcome.

## Color

- **A brand accent is not applied raw. Generate tokens and keep label contrast at AA or better.**
  Why: a pale lime with white text looks branded and fails to read.

## Surfaces

- **Shaders are a single cover moment, lazy-loaded, with a still fallback.**
  Why: a canvas on every card costs battery and fights the quiet shell.

## Recording new rules

Run the `learn-tasteful` skill at the end of a session. Write only corrections the user approved.
