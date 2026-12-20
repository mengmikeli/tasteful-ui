export const SITE_ORIGIN = "https://tasteful-ui.vercel.app"
export const GITHUB_URL = "https://github.com/mengmikeli/tasteful-ui"
export const ALL_INSTALL = `npx shadcn add ${SITE_ORIGIN}/r/tasteful-all.json`

export const CRAFT_TAGS = [
  "origin",
  "timing",
  "layout stability",
  "pointer",
  "gestures",
] as const

export type CraftTag = (typeof CRAFT_TAGS)[number]

export const SURFACES = [
  { id: "overlays", title: "Overlays" },
  { id: "buttons", title: "Buttons" },
  { id: "navigation", title: "Navigation" },
  { id: "feedback", title: "Feedback" },
] as const

export type SurfaceId = (typeof SURFACES)[number]["id"]

export type ComponentEntry = {
  slug: string
  name: string
  navLabel: string
  surface: SurfaceId
  takeaway: string
  tags: CraftTag[]
  guide: string
  craftNotes: string[]
  spotlight?: boolean
}

export const COMPONENTS: ComponentEntry[] = [
  {
    slug: "origin-aware-popover",
    name: "Popover / DropdownMenu",
    navLabel: "Popover / DropdownMenu",
    surface: "overlays",
    takeaway:
      "A flipped menu should grow from the corner that actually landed next to the trigger, not from a hardcoded top-right origin.",
    tags: ["origin"],
    guide: "/guides/origin-aware-popover.md",
    craftNotes: [
      "Scale from the trigger. After collision handling, read the landed box and set transform-origin to the corner nearest the trigger.",
      "A hardcoded top-right origin makes a flipped menu grow out of the corner farthest from the button.",
      "Measure on open and again on the next animation frame, in case positioning settles a frame later.",
    ],
    spotlight: true,
  },
  {
    slug: "exit-faster-than-enter",
    name: "Dialog / Drawer",
    navLabel: "Dialog / Drawer",
    surface: "overlays",
    takeaway:
      "Opening can take 250ms because the user is watching; closing should leave in 150ms so the page is usable again.",
    tags: ["timing"],
    guide: "/guides/exit-faster-than-enter.md",
    craftNotes: [
      "Enter around 250ms. Exit around 150ms. CSS transitions use the destination state's duration.",
      "Slow-motion in the demo stretches both timings so the asymmetry is easy to see.",
    ],
  },
  {
    slug: "safe-hover-tooltip",
    name: "HoverCard & Tooltips",
    navLabel: "HoverCard & Tooltips",
    surface: "overlays",
    takeaway:
      "Keep a hover card open across the diagonal gap, and let a toolbar delay only the first tooltip.",
    tags: ["pointer"],
    guide: "/guides/safe-hover-tooltip.md",
    craftNotes: [
      "Keep a hover card open across the diagonal gap with an invisible safe bridge.",
      "Delay only the first toolbar tooltip. ui-sdk already hands off instantly after that.",
    ],
  },
  {
    slug: "stable-label-swap",
    name: "Stable-Width Button",
    navLabel: "Stable-Width Button",
    surface: "buttons",
    takeaway:
      "Stack every label in one grid cell so Copy / Copied never shoves the rest of the toolbar sideways.",
    tags: ["layout stability"],
    guide: "/guides/stable-label-swap.md",
    craftNotes: [
      "Put every label in one CSS grid cell (`grid-area: 1 / 1`) so the button width stays at the longest label.",
      "Neighbouring controls should not shift when the visible label changes.",
    ],
  },
  {
    slug: "hold-to-delete",
    name: "Hold-to-Delete",
    navLabel: "Hold-to-Delete",
    surface: "buttons",
    takeaway:
      "A destructive action should fill while held, drain if you let go, and fire only when the hold completes.",
    tags: ["pointer"],
    guide: "/guides/hold-to-delete.md",
    craftNotes: [
      "Use `bindHold` from `@ui-sdk/core`. Fill while held (~1s), drain on early release, fire only on completion.",
      "The hold takes the place of a second confirm click for irreversible actions.",
    ],
    spotlight: true,
  },
  {
    slug: "cmdk-highlight-nearest",
    name: "Command Menu",
    navLabel: "Command Menu",
    surface: "navigation",
    takeaway:
      "Arrow keys should move the highlight. The list only scrolls when the highlight reaches an edge.",
    tags: ["layout stability"],
    guide: "/guides/cmdk-highlight-nearest.md",
    craftNotes: [
      'Use `scrollIntoView({ block: "nearest" })`. Never pin the active row to the top.',
      "Keyboard navigation should move the highlight; the list stays put until the highlight reaches an edge.",
    ],
  },
  {
    slug: "toast-pause-friction",
    name: "Toast",
    navLabel: "Toast",
    surface: "feedback",
    takeaway:
      "A toast should wait while you read it, and a swipe the wrong way should resist like a rubber band.",
    tags: ["gestures"],
    guide: "/guides/toast-pause-friction.md",
    craftNotes: [
      "Pause the CSS timer on `:hover` and `:focus-within`.",
      "A wrong-way swipe uses rubber-band damping, not a hard lock. Dismiss in the allowed direction.",
    ],
    spotlight: true,
  },
]

export const SPOTLIGHT_SLUGS = COMPONENTS.filter((item) => item.spotlight).map(
  (item) => item.slug
)

export function installCommand(slug: string) {
  return `npx shadcn add ${SITE_ORIGIN}/r/${slug}.json`
}

export function getComponent(slug: string) {
  return COMPONENTS.find((item) => item.slug === slug)
}

export function getSurface(id: SurfaceId) {
  return SURFACES.find((item) => item.id === id)
}

export function componentsBySurface(surface: SurfaceId) {
  return COMPONENTS.filter((item) => item.surface === surface)
}

export function adjacentComponents(slug: string) {
  const index = COMPONENTS.findIndex((item) => item.slug === slug)
  return {
    previous: index > 0 ? COMPONENTS[index - 1] : undefined,
    next:
      index >= 0 && index < COMPONENTS.length - 1
        ? COMPONENTS[index + 1]
        : undefined,
  }
}
