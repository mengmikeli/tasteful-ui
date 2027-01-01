---
name: tasteful-ui
description: Taste, explained, for people building with AI. Use when installing tasteful-ui, choosing a craft component, generating an accent theme, or checking Stock vs Tasteful. Pair with page-level art direction skills; do not copy those skills.
---

# tasteful-ui

Taste, explained, for people building with AI.

Humans get the motion. Agents get typed APIs, a reason for each upgrade, and a check they can run in the browser.

This skill is the component and token layer. It does not replace page-level art direction.

## Install the skill

```bash
npx skills add mengmikeli/tasteful-ui
```

Install neighbouring skills the same way when the job needs them:

```bash
npx skills add Leonxlnx/taste-skill
npx skills add emilkowalski/skills
npx skills add greensock/gsap-skills
npx motion-ai
```

## How this composes

| Layer | Use | Do not use it for |
| --- | --- | --- |
| Taste Skill | Whole-page art direction, references, copy, browser look-check | Replacing tasteful-ui controls |
| Emil Kowalski skills | Animation review, gestures, choreography, recording taste corrections | Shipping a second button system |
| Motion | Drag, inertia, layout, timelines in product UI | Rewriting PressSpring or LiquidTabs |
| GSAP skills | Long scroll timelines if the product already chose GSAP | Adding `gsap` to tasteful-ui |
| tasteful-ui | Controls, tokens, Stock vs Tasteful proof | Inventing a new page layout language |

tasteful-ui keeps its own judgment. Borrow a relationship, then build the control in this system: 32px capsules, circular icon buttons, pill segmented tracks.

## Install the library

Package:

```bash
npm install @tasteful-ui/react @ui-sdk/core @ui-sdk/react
```

```tsx
import "@tasteful-ui/react/tokens.css"
import "@tasteful-ui/react/styles.css"
```

Optional entries (install the matching peer, pinned):

```bash
npm install motion@15.0.4
npm install @paper-design/shaders-react@0.0.84
```

```tsx
import { ReorderList } from "@tasteful-ui/react/motion"
import { ShaderCover } from "@tasteful-ui/react/shaders"
import { generateAccentTheme } from "@tasteful-ui/react/theme"
```

Registry:

```bash
npx shadcn add https://tasteful-ui.vercel.app/r/tasteful-all.json
```

Ink preset: `data-tasteful-theme="ink"` or `.tasteful-ink`.

## When to use each piece

- **OriginAwareMenu / Popover.** A menu that can flip. Why: people track the trigger; growing from the far corner feels like a different control opened.
- **AsymmetricDialog.** Any overlay the user opens on purpose. Why: opening can take a beat; closing should free the page.
- **HoverCard / Tooltip.** Pointer previews and toolbars. Why: the diagonal gap should not dismiss the card; only the first tooltip waits.
- **StableLabelButton.** Copy / Copied and any swapping verb. Why: neighbours should not jump when the word changes.
- **HoldToDeleteButton.** Destructive actions. Why: a click is too cheap; a hold shows intent and can be cancelled.
- **PressSpringButton.** Primary taps. Why: a press should feel physical, then settle.
- **HeartToggle.** Like, then adopt. Why: two intents, one stable label width.
- **NearestCommand.** Keyboard lists. Why: arrows move the highlight; the list only scrolls at the edge.
- **LiquidTabs.** A small set of views. Why: one pill travels; the eye follows one object.
- **toast().** Brief confirmation. Why: reading pauses the timer; a wrong-way swipe resists.
- **Glass / Well / SearchCapsule.** Shell chrome. Why: glass is a material with fallbacks; wells group without divider lines.
- **ReorderList.** Ordered collections. Why: drag plus layout springs beat a pair of Up/Down buttons, and keyboard grab stays available.
- **generateAccentTheme.** One brand color. Why: a hex is not a theme until the label, wash, and contrast are proven.
- **ShaderCover.** One hero or cover. Why: grain or liquid metal can mark a moment; every card should stay quiet.
- **Textures.** Opt-in surface materials. Why: grain on a card, debossed grain in a well, emboss on PressSpring, brushed metal on a secondary, black-and-acid dither only on a cover. Density changes the pattern, not just opacity. Default is none. Animated Paper stays off unless `textureAnimated` is set.

## Verify in the browser

After you change UI, open the running page. Do not stop at a screenshot of the happy path.

1. Play Stock and Tasteful on the same task. Tasteful must win on the stated craft rule.
2. Check light and dark, desktop and a narrow phone width.
3. Tab through. Focus rings stay visible. Icon buttons stay circular. Capsules stay 32px (44px on coarse pointers).
4. Turn on reduced motion. Springs and shaders must settle or freeze; the task still works.
5. For accent work, read the contrast report. AA is the floor for labels.
6. Interrupt motion halfway. Nothing should jump to a different layout.
7. If the user corrected a visual choice, run `learn-tasteful` before you leave.

## Attribution

Glass rim inspiration: Liquid Glass UI by Bilal Abdullah Gürşen (MIT). Independent reimplementation.

Motion (MIT), chroma-js (BSD-3-Clause AND Apache-2.0 ColorBrewer), Paper Shaders (Apache-2.0, pin 0.0.84). GSAP is not a dependency: its library license is not open source, and Motion already covers product motion here.

## Package verify

- `npm run build --workspace=@tasteful-ui/react` and `npm test`
- Showcase: `npm run typecheck`, `npm run lint`, `npm run build`
