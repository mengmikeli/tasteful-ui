"use client"

import dynamic from "next/dynamic"

const DEMOS = {
  "origin-aware-popover": dynamic(() =>
    import("@/components/showcase/demos/popover-demo").then(
      (mod) => mod.PopoverDemo
    )
  ),
  "exit-faster-than-enter": dynamic(() =>
    import("@/components/showcase/demos/dialog-demo").then(
      (mod) => mod.DialogDemo
    )
  ),
  "safe-hover-tooltip": dynamic(() =>
    import("@/components/showcase/demos/hover-tooltip-demo").then(
      (mod) => mod.HoverTooltipDemo
    )
  ),
  "stable-label-swap": dynamic(() =>
    import("@/components/showcase/demos/label-swap-demo").then(
      (mod) => mod.LabelSwapDemo
    )
  ),
  "hold-to-delete": dynamic(() =>
    import("@/components/showcase/demos/hold-delete-demo").then(
      (mod) => mod.HoldDeleteDemo
    )
  ),
  "press-spring": dynamic(() =>
    import("@/components/showcase/demos/press-spring-demo").then(
      (mod) => mod.PressSpringDemo
    )
  ),
  "heart-toggle": dynamic(() =>
    import("@/components/showcase/demos/heart-toggle-demo").then(
      (mod) => mod.HeartToggleDemo
    )
  ),
  "cmdk-highlight-nearest": dynamic(() =>
    import("@/components/showcase/demos/command-demo").then(
      (mod) => mod.CommandDemo
    )
  ),
  "liquid-tabs": dynamic(() =>
    import("@/components/showcase/demos/liquid-tabs-demo").then(
      (mod) => mod.LiquidTabsDemo
    )
  ),
  "drag-reorder": dynamic(() =>
    import("@/components/showcase/demos/drag-reorder-demo").then(
      (mod) => mod.DragReorderDemo
    )
  ),
  "toast-pause-friction": dynamic(() =>
    import("@/components/showcase/demos/toast-demo").then(
      (mod) => mod.ToastDemo
    )
  ),
  "glass-surfaces": dynamic(() =>
    import("@/components/showcase/demos/glass-surfaces-demo").then(
      (mod) => mod.GlassSurfacesDemo
    )
  ),
  "chrome-primitives": dynamic(() =>
    import("@/components/showcase/demos/chrome-demo").then(
      (mod) => mod.ChromeDemo
    )
  ),
  "shader-cover": dynamic(() =>
    import("@/components/showcase/demos/shader-cover-demo").then(
      (mod) => mod.ShaderCoverDemo
    )
  ),
  "accent-theme": dynamic(() =>
    import("@/components/showcase/demos/accent-theme-demo").then(
      (mod) => mod.AccentThemeDemo
    )
  ),
  textures: dynamic(() =>
    import("@/components/showcase/demos/textures-demo").then(
      (mod) => mod.TexturesDemo
    )
  ),
} as const

function ComponentWorkbench({ slug }: { slug: string }) {
  const Demo = DEMOS[slug as keyof typeof DEMOS]
  if (!Demo) return null
  return <Demo />
}

export { ComponentWorkbench, DEMOS }
