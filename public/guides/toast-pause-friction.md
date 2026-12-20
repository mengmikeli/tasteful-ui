---
title: A toast that waits while you read it, and resists a swipe the wrong way
slug: toast-pause-friction
summary: Auto-dismiss pauses on hover or focus. Swiping in the allowed direction dismisses; swiping the other way follows with rubber-band friction instead of a hard lock.
---

# A toast that waits while you read it, and resists a swipe the wrong way

## What it looks like

A confirmation toast slides in and starts a countdown, shown as a thin progress bar. When the pointer rests on the toast, or keyboard focus is inside it, the countdown stops. Dragging down dismisses it. Dragging up does not lock: the toast follows, slows, and springs back.

## When to use it

Any toast or snackbar that disappears on a timer, especially one with Undo, View, or Retry. Pause-on-hover keeps people from losing the action. Friction makes the wrong swipe feel physical.

## How it works

- The timer is a CSS animation on the progress bar. `:hover` and `:focus-within` set `animation-play-state: paused`. `animationend` dismisses the toast, so there is no second `setTimeout` to keep in sync.
- Drag uses `bindDrag` from `@ui-sdk/core`. Positive `dy` follows 1:1. Negative `dy` uses `limit * (1 - 1 / (|dy| / limit * k + 1))`.
- Release dismisses past a distance or velocity threshold; otherwise the toast springs back to 0.
- ui-sdk Toast already pauses region timers on hover and focus. This registry item is the explicit craft version used in the Stock vs Tasteful demo, including wrong-way friction.

## Parameters

| Token | Default | Effect |
| --- | --- | --- |
| duration | `4000ms` | Time on screen when nothing pauses it. |
| LIMIT | `24px` | How far the toast can travel the wrong way. |
| K | `1.4` | How quickly resistance builds. |
| DISMISS_DIST | `60px` | Distance that commits dismissal. |
| DISMISS_VELOCITY | `0.5 px/ms` | A flick dismisses a short drag. |

## Accessibility and reduced motion

Use `role="status"` and `aria-live="polite"`. Provide a close or Undo button. Pause while focused. Under reduced motion, keep the timer and fade only.

## Sources

- Pause on hover: https://x.com/andreaskruszaki/status/2132781462546268513
- Friction swipe: https://x.com/emilkowalski/status/2109640956882592128
