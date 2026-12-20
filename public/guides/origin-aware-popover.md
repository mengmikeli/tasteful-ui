---
title: Origin-aware popover and menu animations that follow the box that landed
slug: origin-aware-popover
summary: Dropdowns, popovers and menus should scale from the trigger, and when collision handling flips the surface above the button the origin should move to the edge that actually landed.
---

# Origin-aware popover and menu animations that follow the box that landed

## What it looks like

A menu opens and grows out of the button that triggered it. Near the bottom of a list there is no room below, so the menu flips above the button. A stock origin stays `top right`, so the flipped menu grows out of the corner farthest from the button. The tasteful origin is read from the box that landed: `bottom right` when it flipped above, `top right` when it opened below.

## When to use it

Every trigger-based surface that can be repositioned: row action menus, dropdowns, popovers, select lists, tooltips. Centered modals have no trigger edge and can scale from the center.

## How it works

- ui-sdk and shadcn expose `--transform-origin` on popup content. Use it, then correct it after collision handling if the landed box disagrees.
- `position-try` fallbacks change inset, margin and sizing. They do not change a hardcoded `transform-origin`.
- After the menu opens, measure both boxes: if the menu's bottom edge is at or above the button's top edge, it flipped above, so the origin goes to the bottom. The horizontal side is the side of the menu closest to the button's centre.
- Measure on open and again on the next animation frame, in case positioning settles a frame later.

## Implementation notes for this registry item

`OriginAwareMenu` wraps the shadcn `DropdownMenu` on the ui-sdk base. On `onOpenChange(true)` it calls `originFromLandedBox` from `@/lib/craft` and writes `--ox` / `--oy`.

Stock comparison in the showcase forces `transform-origin: top right`.

## Parameters

| Token | Default | Effect |
| --- | --- | --- |
| initial scale | `0.95` | How far the menu grows. Keep it subtle. |
| duration | `160–180ms` | Under 200ms feels responsive. |
| easing | `cubic-bezier(.2,.8,.2,1)` | Ease-out. |

## Accessibility and reduced motion

Keep `aria-expanded` and menu roles from the underlying ui-sdk menu. Under `prefers-reduced-motion: reduce`, fade only.

## Sources

- Origin-aware principle: https://x.com/emilkowalski/status/2123029498694410401
- Flip-aware origin: https://x.com/agrrixm/status/2133880998504923381
