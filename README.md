# tasteful-ui

Taste, explained, for people building with AI. Interaction craft for React, as a shadcn registry or the `@tasteful-ui/react` package.

The showcase plays Stock vs Tasteful upgrades. The library lives at `/components` and `/components/[slug]`.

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

Accent tokens from one color:

```tsx
import { generateAccentTheme } from "@tasteful-ui/react/theme"
```

Drag reorder (install `motion@15.0.4`):

```tsx
import { ReorderList } from "@tasteful-ui/react/motion"
```

Shader cover (install pinned `@paper-design/shaders-react@0.0.84`):

```tsx
import { ShaderCover } from "@tasteful-ui/react/shaders"
```

Dark-first **ink** preset:

```html
<html data-tasteful-theme="ink">
```

### 2. shadcn registry (copy-paste)

```bash
npx shadcn add https://tasteful-ui.vercel.app/r/tasteful-all.json
npx shadcn add mengmikeli/tasteful-ui/tasteful-all
```

### 3. Agent skill

```bash
npx skills add mengmikeli/tasteful-ui
```

Read `DESIGN.md` before changing UI. Pair with Taste Skill for page-level art direction and Emil Kowalski's skills for animation review. Do not add GSAP unless the product already chose it.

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
- `@tasteful-ui/react` 0.3.0, built with tsup (ESM + `.d.ts`)
- Next.js App Router showcase, TypeScript, Tailwind CSS 4
- `@ui-sdk/react` + `@ui-sdk/core` `0.1.0-beta.26`

## Attribution

- Glass rim and liquid tab-pill inspiration: Liquid Glass UI by Bilal Abdullah Gürşen ([liquid-glass](https://github.com/bilalgursen/liquid-glass), MIT). Independent reimplementation; no code copied.
- Motion ([motiondivision/motion](https://github.com/motiondivision/motion), MIT) for drag, inertia, and layout on `ReorderList`.
- chroma-js ([gka/chroma.js](https://github.com/gka/chroma.js), BSD-3-Clause AND Apache-2.0 ColorBrewer) for accent scales and contrast.
- Paper Shaders ([paper-design/shaders](https://github.com/paper-design/shaders), Apache-2.0), pinned at 0.0.84. See `NOTICE`.
- Taste Skill and Emil Kowalski skills informed the agent layer. Skill text here is original.
- GSAP skills are referenced for scroll timelines. The `gsap` library is not a dependency.

## License

MIT. See `LICENSE`.

## Scripts

- `npm run dev` — build the package, then start the showcase
- `npm run build` — package + Next.js production build
- `npm run test` — Vitest in `packages/react`
- `npm run lint` / `npm run typecheck`
- `npm run registry:build` — write `public/r/*.json`
