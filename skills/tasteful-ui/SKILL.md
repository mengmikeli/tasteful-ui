---
name: tasteful-ui
description: Install and apply tasteful-ui interaction craft upgrades on shadcn/ui projects that use the ui-sdk base (@ui-sdk/core, @ui-sdk/react). Use when adding origin-aware menus, stable button labels, hold-to-delete, asymmetric dialog motion, nearest command scrolling, pause-and-friction toasts, or hover-card/tooltip handoff.
---

# tasteful-ui

Plug-and-play interaction craft for shadcn/ui + ui-sdk. Humans get the motion; agents get typed state through the ui-sdk agent bridge.

## When to use

- The project is Next.js App Router + Tailwind + shadcn/ui.
- Prefer the `ui-sdk` base (`npx shadcn init --base ui-sdk`). Keep `@layer ui-sdk;` as the first line of global CSS.
- Read installed docs at `node_modules/@ui-sdk/react/docs/llms.txt` before changing a primitive.

## Install from the registry

Replace `<origin>` with the deployed showcase origin.

```bash
npx shadcn add <origin>/r/tasteful-all.json
npx shadcn add <origin>/r/origin-aware-popover.json
npx shadcn add <origin>/r/stable-label-swap.json
npx shadcn add <origin>/r/hold-to-delete.json
npx shadcn add <origin>/r/exit-faster-than-enter.json
npx shadcn add <origin>/r/cmdk-highlight-nearest.json
npx shadcn add <origin>/r/toast-pause-friction.json
npx shadcn add <origin>/r/safe-hover-tooltip.json
```

GitHub source registry:

```bash
npx shadcn add mengmikeli/tasteful-ui/tasteful-all
```

After install, import `app/tasteful.css` (or the copied `tasteful.css`) from global CSS.

## The 7 craft rules

1. **Origin-aware + flip-aware menus.** Scale from the trigger. After collision handling, read the landed box and set `transform-origin` to the corner nearest the trigger. Guide: `guides/origin-aware-popover.md`.
2. **Stable label swap.** Put every label in one CSS grid cell (`grid-area: 1 / 1`). Guide: `guides/stable-label-swap.md`.
3. **Hold to delete.** Use `bindHold` from `@ui-sdk/core`. Fill while held (~1s), drain on early release, fire only on completion. Guide: `guides/hold-to-delete.md`.
4. **Exit faster than enter.** ~250ms enter, ~150ms exit. CSS transitions use the destination state's duration. Guide: `guides/exit-faster-than-enter.md`.
5. **Highlight moves, not the list.** `scrollIntoView({ block: "nearest" })`. Never pin the active row to the top. Guide: `guides/cmdk-highlight-nearest.md`.
6. **Toast pause + friction.** Pause the CSS timer on `:hover` and `:focus-within`. Wrong-way swipe uses rubber-band damping, not a hard lock. Guide: `guides/toast-pause-friction.md`.
7. **Safe hover + instant tooltips.** Keep a hover card open across the diagonal gap. Delay only the first toolbar tooltip; ui-sdk already hands off after that. Guide: `guides/safe-hover-tooltip.md`.

## ui-sdk notes

Published packages: `@ui-sdk/core`, `@ui-sdk/react`. Agent APIs that actually ship:

- `createAgent` from `@ui-sdk/react/agent`
- `agentTools` from `@ui-sdk/core/agent`
- Behaviors: `createPopup`, `createRovingFocus`, `createSelection`, `createTypeahead`, `bindHold`, `bindDrag`

`defineAgentBehavior` is not exported by `@ui-sdk/core@0.1.0-beta.26`. Drive components through `createAgent().snapshot()` / `act()`, and give custom primitives an `agent` key.

Compose missing pieces with core behaviors and shadcn tokens (`bg-background`, `text-muted-foreground`, `border-border`). Do not add manual `z-index` on overlays.

## Verify

- `next build` with zero TypeScript and lint errors.
- Play Stock vs Tasteful on the showcase before shipping a change.
