export const SITE_ORIGIN = "https://tasteful-ui.vercel.app"
export const GITHUB_URL = "https://github.com/mengmikeli/tasteful-ui"
export const ALL_INSTALL = `npx shadcn add ${SITE_ORIGIN}/r/tasteful-all.json`
export const PACKAGE_INSTALL = "npm install @tasteful-ui/react"

export const CRAFT_TAGS = [
  "origin",
  "timing",
  "layout stability",
  "pointer",
  "gestures",
  "surfaces",
  "motion",
  "color",
] as const

export type CraftTag = (typeof CRAFT_TAGS)[number]

export const SURFACES = [
  { id: "overlays", title: "Overlays" },
  { id: "buttons", title: "Buttons" },
  { id: "navigation", title: "Navigation" },
  { id: "feedback", title: "Feedback" },
  { id: "surfaces", title: "Surfaces" },
  { id: "theme", title: "Theme & craft" },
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
      "Use `bindHold` from `@ui-sdk/core`. Fill while held, drain on early release, fire only on completion.",
      "Shift+Click, Shift+Enter, and Shift+Space skip the wait for keyboard users.",
    ],
    spotlight: true,
  },
  {
    slug: "press-spring",
    name: "Press Spring",
    navLabel: "Press Spring",
    surface: "buttons",
    takeaway:
      "A press should squish the control, then spring back past rest so the tap feels physical.",
    tags: ["motion"],
    guide: "/guides/press-spring.md",
    craftNotes: [
      "Squish to about 96% × 90% on pointer or keyboard press, then spring back with a small overshoot.",
      "Fine pointers get a gentle 3% hover swell. Reduced motion skips the spring.",
    ],
  },
  {
    slug: "heart-toggle",
    name: "Heart Toggle",
    navLabel: "Heart Toggle",
    surface: "buttons",
    takeaway:
      "Tap to like, hold or Shift to adopt, and keep the label width stable while the glyph fills from the center.",
    tags: ["pointer", "layout stability"],
    guide: "/guides/heart-toggle.md",
    craftNotes: [
      "Three states: default, liked, adopted. Tap likes; hold ~600ms or Shift adopts.",
      "Controlled async onAction rolls back on failure and can pair with toast().",
    ],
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
    slug: "liquid-tabs",
    name: "Liquid Tabs & Filters",
    navLabel: "Liquid Tabs & Filters",
    surface: "navigation",
    takeaway:
      "One pill travels behind the active option. The leading edge is stiff, the trailing edge follows, and the pill stretches then squashes on arrival.",
    tags: ["motion"],
    guide: "/guides/liquid-tabs.md",
    craftNotes: [
      "Two independent edge springs, stretch capped near 1.55×, squash on arrival.",
      "Pointer sheen rides the pill rim. Optional refraction falls back to crisp backdrop blur.",
    ],
    spotlight: true,
  },
  {
    slug: "drag-reorder",
    name: "Drag Reorder",
    navLabel: "Drag Reorder",
    surface: "navigation",
    takeaway:
      "A list should follow the finger, keep its place with layout springs, and still move with the keyboard.",
    tags: ["gestures", "motion"],
    guide: "/guides/drag-reorder.md",
    craftNotes: [
      "Motion supplies drag, inertia, and layout. Rows stay 32px capsules so the control shape system holds.",
      "Space grabs a focused row; arrows move it. Reduced motion snaps instead of springing.",
    ],
    spotlight: true,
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
      "Call toast(message, { variant, duration, action }) and mount <Toaster />.",
      "Pause on hover or focus. Error toasts last 1600ms longer. Exit is faster than enter.",
    ],
    spotlight: true,
  },
  {
    slug: "glass-surfaces",
    name: "Glass, Cards & Wells",
    navLabel: "Glass, Cards & Wells",
    surface: "surfaces",
    takeaway:
      "Glass is a material with fallbacks. Cards keep the look without blur. Wells group rows with tint and hover plates, never divider lines.",
    tags: ["surfaces"],
    guide: "/guides/glass-surfaces.md",
    craftNotes: [
      "Glass tiers 1–3 add frost, a hairline specular rim, pointer sheen, and ambient shadow. Reduced transparency falls back to a solid card.",
      "Optional refraction uses an SVG lens on supported engines. Well rows use a hover plate, never divider lines.",
    ],
  },
  {
    slug: "chrome-primitives",
    name: "Search, Stats & Chips",
    navLabel: "Search, Stats & Chips",
    surface: "surfaces",
    takeaway:
      "Capsule search, tabular sans stats, and compact chips share the same pill height and ink tokens.",
    tags: ["surfaces"],
    guide: "/guides/chrome-primitives.md",
    craftNotes: [
      "SearchCapsule has an accessible label, a clear button, and an optional shortcut badge. Focus uses a soft halo, not a hard ring.",
      'StatWell uses tabular sans figures in the same family as the surrounding UI. Badge tone="new" marks a fresh item.',
    ],
  },
  {
    slug: "shader-cover",
    name: "Shader Cover",
    navLabel: "Shader Cover",
    surface: "surfaces",
    takeaway:
      "A cover can carry grain or liquid metal, then fall back to a still wash when motion or WebGL is unavailable.",
    tags: ["surfaces"],
    guide: "/guides/shader-cover.md",
    craftNotes: [
      "Paper Shaders is pinned at 0.0.84 and lazy-loaded. The static fallback paints first.",
      "Reduced motion keeps the still wash. Use one cover moment, not a shader on every card.",
    ],
  },
  {
    slug: "accent-theme",
    name: "Accent Theme",
    navLabel: "Accent Theme",
    surface: "theme",
    takeaway:
      "One brand color is not a theme. Generate the fill, the label, the wash, and a contrast report from that single accent.",
    tags: ["color"],
    guide: "/guides/accent-theme.md",
    craftNotes: [
      "chroma-js builds a lab-mixed scale and checks WCAG contrast before any token is applied.",
      "If the raw accent fails on its own label, Tasteful nudges the fill. A pale lime keeps its hue, uses dark type, and adds a hairline so the button stays visible.",
    ],
    spotlight: true,
  },
  {
    slug: "textures",
    name: "Textures",
    navLabel: "Textures",
    surface: "theme",
    takeaway:
      "A surface can carry one quiet material. Density changes the pattern itself, and the default stays the current untextured look.",
    tags: ["surfaces"],
    guide: "/guides/textures.md",
    craftNotes: [
      "Texture is opt-in. data-texture and a clipped overlay sit under the content, so the box never grows.",
      "subtle / medium / bold snap to a 10–90 density ramp. Hatch tightens then cross-hatches; halftone dots grow; dither fills more Bayer cells.",
      "Grain on cards, debossed grain on wells, emboss on PressSpring, brushed metal on a secondary button. Black-and-acid dither is the one loud cover.",
    ],
    spotlight: true,
  },
]

export const SPOTLIGHT_SLUGS = COMPONENTS.filter((item) => item.spotlight).map(
  (item) => item.slug
)

const REGISTRY_SLUGS = new Set([
  "origin-aware-popover",
  "exit-faster-than-enter",
  "safe-hover-tooltip",
  "stable-label-swap",
  "hold-to-delete",
  "cmdk-highlight-nearest",
  "toast-pause-friction",
  "liquid-tabs",
  "drag-reorder",
  "accent-theme",
  "shader-cover",
  "textures",
])

export function installCommand(slug: string) {
  if (!REGISTRY_SLUGS.has(slug)) {
    return "npm install @tasteful-ui/react"
  }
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

export function populatedSurfaces() {
  return SURFACES.filter(
    (surface) => componentsBySurface(surface.id).length > 0
  )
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
