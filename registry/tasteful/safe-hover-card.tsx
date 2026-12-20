"use client"

import * as React from "react"

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { pointerInSafeBridge } from "@/lib/craft"

type SafeHoverCardProps = {
  trigger: React.ReactNode
  children: React.ReactNode
  safeBridge?: boolean
}

function SafeHoverCard({
  trigger,
  children,
  safeBridge = true,
}: SafeHoverCardProps) {
  const [open, setOpen] = React.useState(false)
  const triggerRef = React.useRef<HTMLElement | null>(null)
  const contentRef = React.useRef<HTMLDivElement | null>(null)
  const lastPoint = React.useRef({ x: 0, y: 0 })
  const closeTimer = React.useRef<number>(0)

  React.useEffect(() => {
    if (!safeBridge) return

    function onMove(event: PointerEvent) {
      lastPoint.current = { x: event.clientX, y: event.clientY }
      if (!open) return
      const card = contentRef.current?.getBoundingClientRect()
      const triggerBox = triggerRef.current?.getBoundingClientRect()
      if (!card || !triggerBox) return
      const overCard =
        event.clientX >= card.left &&
        event.clientX <= card.right &&
        event.clientY >= card.top &&
        event.clientY <= card.bottom
      const overTrigger =
        event.clientX >= triggerBox.left &&
        event.clientX <= triggerBox.right &&
        event.clientY >= triggerBox.top &&
        event.clientY <= triggerBox.bottom
      if (overCard || overTrigger) {
        window.clearTimeout(closeTimer.current)
        return
      }
      const from = {
        x: (triggerBox.left + triggerBox.right) / 2,
        y: triggerBox.bottom,
      }
      if (pointerInSafeBridge(lastPoint.current, from, card)) {
        window.clearTimeout(closeTimer.current)
        return
      }
      window.clearTimeout(closeTimer.current)
      closeTimer.current = window.setTimeout(() => setOpen(false), 80)
    }

    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [open, safeBridge])

  return (
    <HoverCard
      open={open}
      onOpenChange={setOpen}
      delay={200}
      closeDelay={safeBridge ? 180 : 0}
    >
      <HoverCardTrigger
        href="#preview"
        ref={triggerRef as never}
        className="font-medium underline-offset-4 hover:underline"
      >
        {trigger}
      </HoverCardTrigger>
      <HoverCardContent
        ref={contentRef as never}
        align="start"
        sideOffset={12}
        className="w-72"
      >
        {children}
      </HoverCardContent>
    </HoverCard>
  )
}

export { SafeHoverCard }
