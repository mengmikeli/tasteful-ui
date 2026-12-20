---
title: HoverCard safe bridge and instant toolbar tooltip handoff
slug: safe-hover-tooltip
summary: A hover card stays open while the pointer travels the diagonal gap from trigger to card. A toolbar delays only the first tooltip, then switches instantly as the pointer glides across adjacent buttons.
---

# HoverCard safe bridge and instant toolbar tooltip handoff

## What it looks like

Hover a name and a profile card appears below it. Move diagonally toward a link inside the card. On the stock side the card vanishes as soon as the pointer leaves the trigger, because the gap is empty space. On the tasteful side an invisible safe bridge covers that diagonal, so the card stays put until the pointer arrives.

Beside it, a formatting toolbar. The first tooltip waits about half a second. After that, sliding to Bold, Italic, Underline swaps the label immediately. A stock toolbar waits the full delay on every button, so the labels feel sticky.

## When to use it

Hover cards with a gap between trigger and content. Toolbars, icon groups, and any row of controls that each have a tooltip.

## How it works

### Safe bridge

- Record the pointer as it leaves the trigger.
- Build a triangle from that point to the two nearest corners of the card.
- While the pointer is inside the triangle, the trigger, or the card, keep the card open.
- ui-sdk HoverCard already has `closeDelay` (300ms by default) so a straight crossing can succeed. The safe bridge covers the diagonal path that a short delay still drops, especially when the card is wide or offset.

### Instant toolbar handoff

- ui-sdk Tooltip groups without a provider: once one tooltip is open, or closed less than 400ms ago, the next opens at once and gets `data-instant`.
- Set `delay={500}` on the first hover. Adjacent tooltips inherit the handoff.
- The stock demo uses a custom tooltip that always waits 500ms, so the difference is visible even though the ui-sdk default already hands off.

## Implementation notes for this registry item

- `SafeHoverCard` uses `pointerInSafeBridge` from `@/lib/craft`.
- `InstantTooltipToolbar` renders ui-sdk / shadcn tooltips with a 500ms delay and relies on the built-in grouping.

## Accessibility and reduced motion

Hover cards are previews; the trigger remains a real link. Tooltips name icon buttons. Keyboard focus opens tooltips immediately. Under reduced motion, skip scale animations; keep the delays that prevent accidental flashes.

## Parameters

| Token | Default | Effect |
| --- | --- | --- |
| HoverCard delay | `200–600ms` | How long the pointer rests before the card opens. |
| closeDelay | `180–300ms` | Grace period after the pointer leaves. |
| Tooltip delay | `500ms` | First tooltip only. |
| handoff window | `400ms` | ui-sdk's built-in instant window. |
