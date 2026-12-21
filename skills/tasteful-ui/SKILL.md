---
name: tasteful-ui
description: Install tasteful-ui as the @tasteful-ui/react package or from the shadcn registry. Use when adding origin-aware menus, stable labels, hold actions, liquid tabs, glass surfaces, heart toggles, or imperative toasts.
---

# tasteful-ui

Composable interaction craft. Humans get the motion; agents get typed React APIs.

## Two install paths

### Package

```bash
npm install @tasteful-ui/react @ui-sdk/core @ui-sdk/react
```

```tsx
import "@tasteful-ui/react/tokens.css"
import "@tasteful-ui/react/styles.css"
```

Dark-first ink preset for Design Digest shells:

```html
<html data-tasteful-theme="ink">
```

The package CSS is precompiled. Do not require a Tailwind scanner in Vite consumers.

### Registry

```bash
npx shadcn add <origin>/r/tasteful-all.json
npx shadcn add mengmikeli/tasteful-ui/tasteful-all
```

Registry files re-export `@tasteful-ui/react`. Import the package CSS after install.

## Components

- OriginAwareMenu / Popover: `Root / Trigger / Content / Item`
- StableLabel and StableLabelButton
- HoldActionButton (tap + hold + Shift shortcut) and HoldToDeleteButton
- AsymmetricDialog: `Root / Trigger / Content / Header / Title / Description / Footer / Close`
- NearestCommand: `Root / Input / List / Item / Empty`
- `toast()` + `<Toaster />`
- HoverCard and TooltipProvider / Tooltip
- LiquidTabs, LiquidFilterGroup
- PressSpringButton, PressSpringLink
- HeartToggle
- Glass, SurfaceCard, Well, WellRow
- SearchCapsule, StatWell, Chip, Badge

## Attribution

Glass rim and liquid tab-pill inspiration: Liquid Glass UI by Bilal Abdullah Gürşen (MIT). Independent reimplementation; no code copied.

## Verify

- Package: `npm run build --workspace=@tasteful-ui/react` and `npm test`
- Showcase: `npm run typecheck`, `npm run lint`, `npm run build`
