# tasteful-ui

Experimental, plug-and-play interaction craft for **Next.js App Router**, **Tailwind CSS**, and **shadcn/ui** on Vercel/shadcn's **ui-sdk** base (`@ui-sdk/core`, `@ui-sdk/react`).

The showcase plays each upgrade as **Stock vs Tasteful**, side by side, so the difference is easy to record. The front page at `/` is a curated landing; the library lives at `/components` and `/components/[slug]`.

## Quickstart

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Browse the library at [http://localhost:3000/components](http://localhost:3000/components). Press `d` or use the theme button to switch light and dark mode.

```bash
npm run build
npm run start
```

## Stack

- Next.js 16 App Router, TypeScript, Tailwind CSS 4
- shadcn/ui with `style: ui-sdk-nova`
- `@ui-sdk/react` + `@ui-sdk/core` `0.1.0-beta.26`
- Global CSS starts with `@layer ui-sdk;`

Published ui-sdk agent APIs used here: `createAgent` (`@ui-sdk/react/agent`) and `agentTools` (`@ui-sdk/core/agent`). Behaviors used in the craft layer include `bindHold`, `bindDrag`, and `createTypeahead`. `defineAgentBehavior` is not exported by the current `@ui-sdk/core` package.

## The 7 upgrades

| # | Upgrade | Registry item |
| --- | --- | --- |
| 1 | Origin-aware, flip-aware popover / menu | `origin-aware-popover` |
| 2 | Stable-width button label swap | `stable-label-swap` |
| 3 | Hold to delete | `hold-to-delete` |
| 4 | Dialog exit faster than enter | `exit-faster-than-enter` |
| 5 | Command highlight moves, list stays | `cmdk-highlight-nearest` |
| 6 | Toast pause on hover/focus + friction swipe | `toast-pause-friction` |
| 7 | HoverCard safe bridge + instant tooltip handoff | `safe-hover-tooltip` |

Guides live in [`public/guides`](./public/guides). The agent index is [`public/llms.txt`](./public/llms.txt). Each component page links to its guide with **View as Markdown**.

## Registry

Build the static registry:

```bash
npx shadcn build registry.json --output public/r
```

Install into another shadcn project:

```bash
npx shadcn add https://<your-deployment>/r/hold-to-delete.json
npx shadcn add https://<your-deployment>/r/tasteful-all.json
```

GitHub source registry (public repo):

```bash
npx shadcn add mengmikeli/tasteful-ui/tasteful-all
```

## Agent skill

Copy or install [`skills/tasteful-ui/SKILL.md`](./skills/tasteful-ui/SKILL.md) into Cursor, Claude Code, or Codex. The same file is served at `/skills/SKILL.md`.

The skill tells an agent how to install registry items and apply all seven craft rules on a ui-sdk shadcn project.

## Deploy on Vercel

This is a standard Next.js app. Import `mengmikeli/tasteful-ui` in Vercel, or:

```bash
npx vercel
```

No extra runtime, no Edge-only APIs. After deploy, point registry commands at `https://<deployment>/r/<name>.json`.

## Scripts

- `npm run dev` — local showcase
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript
