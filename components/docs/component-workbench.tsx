"use client"

import { ChromeDemo } from "@/components/showcase/demos/chrome-demo"
import { CommandDemo } from "@/components/showcase/demos/command-demo"
import { DialogDemo } from "@/components/showcase/demos/dialog-demo"
import { GlassSurfacesDemo } from "@/components/showcase/demos/glass-surfaces-demo"
import { HeartToggleDemo } from "@/components/showcase/demos/heart-toggle-demo"
import { HoldDeleteDemo } from "@/components/showcase/demos/hold-delete-demo"
import { HoverTooltipDemo } from "@/components/showcase/demos/hover-tooltip-demo"
import { LabelSwapDemo } from "@/components/showcase/demos/label-swap-demo"
import { LiquidTabsDemo } from "@/components/showcase/demos/liquid-tabs-demo"
import { PopoverDemo } from "@/components/showcase/demos/popover-demo"
import { PressSpringDemo } from "@/components/showcase/demos/press-spring-demo"
import { ToastDemo } from "@/components/showcase/demos/toast-demo"
import { AccentThemeDemo } from "@/components/showcase/demos/accent-theme-demo"
import { DragReorderDemo } from "@/components/showcase/demos/drag-reorder-demo"
import { ShaderCoverDemo } from "@/components/showcase/demos/shader-cover-demo"

const DEMOS = {
  "origin-aware-popover": PopoverDemo,
  "exit-faster-than-enter": DialogDemo,
  "safe-hover-tooltip": HoverTooltipDemo,
  "stable-label-swap": LabelSwapDemo,
  "hold-to-delete": HoldDeleteDemo,
  "press-spring": PressSpringDemo,
  "heart-toggle": HeartToggleDemo,
  "cmdk-highlight-nearest": CommandDemo,
  "liquid-tabs": LiquidTabsDemo,
  "toast-pause-friction": ToastDemo,
  "glass-surfaces": GlassSurfacesDemo,
  "chrome-primitives": ChromeDemo,
  "drag-reorder": DragReorderDemo,
  "accent-theme": AccentThemeDemo,
  "shader-cover": ShaderCoverDemo,
} as const

function ComponentWorkbench({ slug }: { slug: string }) {
  const Demo = DEMOS[slug as keyof typeof DEMOS]
  if (!Demo) return null
  return <Demo />
}

export { ComponentWorkbench, DEMOS }
