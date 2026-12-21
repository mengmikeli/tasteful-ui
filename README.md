# tasteful-ui

Interaction craft for React. Use it as a shadcn registry, or install the `@tasteful-ui/react` package.

The showcase plays Stock vs Tasteful upgrades and the Phase 1 shell components. The library lives at `/components` and `/components/[slug]`.

## Two ways to consume

### 1. Package (`@tasteful-ui/react`)

```bash
npm install @tasteful-ui/react @ui-sdk/core @ui-sdk/react
```

```tsx
import "@tasteful-ui/react/tokens.css"
import "@tasteful-ui/react/styles.css"
import { LiquidTabs, HeartToggle, Toaster, toast } from "@tasteful-ui/react"
```

The CSS is precompiled. Vite and other apps do not need a Tailwind scanner.

Optional optical lens:

```tsx
import { GlassLensFilter } from "@tasteful-ui/react/glass-lens"
```

Pass `refraction` to `Glass` / `GlassSurface` or `LiquidTabs` to opt in. Unsupported engines keep the regular `backdrop-filter` glass.

Dark-first **ink** preset (Design Digest):

```html
<html data-tasteful-theme="ink">
```

or wrap a subtree with `class="tasteful-ink"`.

### 2. shadcn registry (copy-paste)

```bash
npx shadcn add https://tasteful-ui.vercel.app/r/tasteful-all.json
npx shadcn add mengmikeli/tasteful-ui/tasteful-all
```

Registry items re-export the same package source and list `@tasteful-ui/react` as a dependency. After install, import the package CSS as above.

## Quickstart

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Press `d` or use the theme button to switch light and dark mode.

```bash
npm run build
npm run start
npm test
```

## Stack

- npm / pnpm workspaces: Next.js showcase + `packages/react`
- `@tasteful-ui/react` 0.2.0, built with tsup (ESM + `.d.ts`)
- Next.js App Router showcase, TypeScript, Tailwind CSS 4
- `@ui-sdk/react` + `@ui-sdk/core` `0.1.0-beta.26`

## Attribution

Glass rim and liquid tab-pill inspiration: Liquid Glass UI by Bilal Abdullah Gürşen ([liquid-glass](https://github.com/bilalgursen/liquid-glass), MIT). This library is an independent reimplementation; no code was copied.

## Scripts

- `npm run dev` — build the package, then start the showcase
- `npm run build` — package + Next.js production build
- `npm run test` — Vitest in `packages/react`
- `npm run lint` / `npm run typecheck`
- `npm run registry:build` — write `public/r/*.json`
