"use client"

import { CommandDemo } from "@/components/showcase/demos/command-demo"
import { DialogDemo } from "@/components/showcase/demos/dialog-demo"
import { HoldDeleteDemo } from "@/components/showcase/demos/hold-delete-demo"
import { HoverTooltipDemo } from "@/components/showcase/demos/hover-tooltip-demo"
import { LabelSwapDemo } from "@/components/showcase/demos/label-swap-demo"
import { PopoverDemo } from "@/components/showcase/demos/popover-demo"
import { ToastDemo } from "@/components/showcase/demos/toast-demo"

const DEMOS = {
  "origin-aware-popover": PopoverDemo,
  "exit-faster-than-enter": DialogDemo,
  "safe-hover-tooltip": HoverTooltipDemo,
  "stable-label-swap": LabelSwapDemo,
  "hold-to-delete": HoldDeleteDemo,
  "cmdk-highlight-nearest": CommandDemo,
  "toast-pause-friction": ToastDemo,
} as const

function ComponentWorkbench({ slug }: { slug: string }) {
  const Demo = DEMOS[slug as keyof typeof DEMOS]
  if (!Demo) return null
  return <Demo />
}

export { ComponentWorkbench, DEMOS }
