"use client"

import * as React from "react"
import { bindDrag } from "@ui-sdk/core"

import { Button } from "@/components/ui/button"
import { dampSwipe } from "@/lib/craft"
import { cn } from "@/lib/utils"

type TastefulToastProps = {
  open: boolean
  title: string
  actionLabel?: string
  duration?: number
  pauseOnHover?: boolean
  friction?: boolean
  onOpenChange?: (open: boolean) => void
}

function TastefulToast({
  open,
  title,
  actionLabel = "Undo",
  duration = 4000,
  pauseOnHover = true,
  friction = true,
  onOpenChange,
}: TastefulToastProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [dy, setDy] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const drag = React.useRef({ startY: 0, lastY: 0, lastT: 0, v: 0, dy: 0 })
  const cleanup = React.useRef<(() => void) | null>(null)

  const endDragSession = React.useCallback(() => {
    cleanup.current?.()
    cleanup.current = null
  }, [])

  React.useEffect(() => endDragSession, [endDragSession])

  if (!open) return null

  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      tabIndex={0}
      className={cn(
        "tasteful-toast pointer-events-auto relative w-[min(360px,calc(100%-2rem))] overflow-hidden rounded-xl border bg-popover px-4 py-3 text-sm text-popover-foreground shadow-lg outline-none select-none",
        "focus-visible:ring-3 focus-visible:ring-ring/50",
        pauseOnHover && "tasteful-toast-pause",
        dragging && "cursor-grabbing",
        !dragging && "cursor-grab"
      )}
      style={{
        ["--toast-duration" as string]: `${duration}ms`,
        transform: `translateY(${dy}px)`,
        transition: dragging ? "none" : "transform 280ms cubic-bezier(.2,.8,.2,1)",
        touchAction: "none",
      }}
      onPointerDown={(event) => {
        const el = ref.current
        if (!el || event.button !== 0) return
        event.preventDefault()
        endDragSession()
        drag.current = {
          startY: event.clientY,
          lastY: event.clientY,
          lastT: event.timeStamp,
          v: 0,
          dy: 0,
        }
        cleanup.current = bindDrag(el, event.nativeEvent, {
          threshold: 4,
          onStart: () => {
            setDragging(true)
          },
          onMove: (sample) => {
            const raw = sample.y - drag.current.startY
            const next = raw >= 0 ? raw : friction ? dampSwipe(raw) : 0
            const dt = sample.event.timeStamp - drag.current.lastT
            if (dt > 0) drag.current.v = (sample.y - drag.current.lastY) / dt
            drag.current.lastY = sample.y
            drag.current.lastT = sample.event.timeStamp
            drag.current.dy = next
            setDy(next)
          },
          onEnd: () => {
            setDragging(false)
            if (drag.current.dy > 60 || drag.current.v > 0.5) {
              onOpenChange?.(false)
            }
            setDy(0)
            endDragSession()
          },
        })
      }}
    >
      <div className="flex items-center gap-3">
        <span className="flex-1">{title}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onOpenChange?.(false)}
        >
          {actionLabel}
        </Button>
      </div>
      <span
        aria-hidden="true"
        className="tasteful-toast-timer absolute inset-x-0 bottom-0 h-0.5 origin-left bg-foreground/40"
        onAnimationEnd={() => onOpenChange?.(false)}
      />
    </div>
  )
}

export { TastefulToast }
