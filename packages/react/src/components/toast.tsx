"use client"

import * as React from "react"
import { bindDrag } from "@ui-sdk/core"

import { dampSwipe } from "../lib/craft"
import { cn } from "../lib/cn"
import {
  dismissToast,
  getToasts,
  subscribeToasts,
  type ToastRecord,
} from "../lib/toast-store"

export type ToasterProps = {
  mode?: "single" | "stacked"
  className?: string
}

function ToastCard({
  item,
  onDismiss,
}: {
  item: ToastRecord
  onDismiss: () => void
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [dy, setDy] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const drag = React.useRef({ startY: 0, lastY: 0, lastT: 0, v: 0, dy: 0 })
  const cleanup = React.useRef<(() => void) | null>(null)
  const remaining = React.useRef(item.duration)
  const started = React.useRef(0)

  React.useEffect(() => {
    remaining.current = item.duration
    started.current = performance.now()
    const id = window.setInterval(() => {
      if (paused || dragging) {
        started.current = performance.now()
        return
      }
      const elapsed = performance.now() - started.current
      if (elapsed >= remaining.current) onDismiss()
    }, 50)
    return () => window.clearInterval(id)
  }, [dragging, item.duration, item.id, onDismiss, paused])

  React.useEffect(() => () => cleanup.current?.(), [])

  return (
    <div
      ref={ref}
      role={item.variant === "error" ? "alert" : "status"}
      aria-live={item.variant === "error" ? "assertive" : "polite"}
      tabIndex={0}
      data-variant={item.variant}
      data-duration={item.duration}
      className="tasteful-toast"
      style={{
        ["--toast-duration" as string]: `${item.duration}ms`,
        transform: `translateY(${dy}px)`,
        transition: dragging
          ? "none"
          : "transform var(--tasteful-dur-exit) var(--tasteful-ease-out)",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={(event) => {
        const el = ref.current
        if (!el || event.button !== 0) return
        event.preventDefault()
        cleanup.current?.()
        drag.current = {
          startY: event.clientY,
          lastY: event.clientY,
          lastT: event.timeStamp,
          v: 0,
          dy: 0,
        }
        cleanup.current = bindDrag(el, event.nativeEvent, {
          threshold: 4,
          onStart: () => setDragging(true),
          onMove: (sample) => {
            const raw = sample.y - drag.current.startY
            const next = raw >= 0 ? raw : dampSwipe(raw)
            const dt = sample.event.timeStamp - drag.current.lastT
            if (dt > 0) {
              drag.current.v = (sample.y - drag.current.lastY) / dt
            }
            drag.current.lastY = sample.y
            drag.current.lastT = sample.event.timeStamp
            drag.current.dy = next
            setDy(next)
          },
          onEnd: () => {
            setDragging(false)
            if (drag.current.dy > 60 || drag.current.v > 0.5) onDismiss()
            setDy(0)
            cleanup.current?.()
            cleanup.current = null
          },
        })
      }}
    >
      <div className="tasteful-toast-row">
        <span className="tasteful-toast-message">{item.message}</span>
        {item.action ? (
          <button
            type="button"
            className="tasteful-toast-action"
            onClick={() => {
              item.action?.onClick()
              onDismiss()
            }}
          >
            {item.action.label}
          </button>
        ) : (
          <button
            type="button"
            className="tasteful-toast-action"
            onClick={onDismiss}
          >
            Dismiss
          </button>
        )}
      </div>
      <span
        aria-hidden="true"
        className="tasteful-toast-timer"
        style={{
          animationPlayState: paused || dragging ? "paused" : "running",
        }}
      />
    </div>
  )
}

function Toaster({ mode = "stacked", className }: ToasterProps) {
  const items = React.useSyncExternalStore(subscribeToasts, getToasts, getToasts)
  const visible = mode === "single" ? items.slice(-1) : items

  if (typeof window === "undefined" && items.length === 0) {
    return <div className={cn("tasteful-toaster", className)} />
  }

  return (
    <div className={cn("tasteful-toaster", className)}>
      {visible.map((item) => (
        <ToastCard
          key={item.id}
          item={item}
          onDismiss={() => dismissToast(item.id)}
        />
      ))}
    </div>
  )
}

export { Toaster }
export { toast } from "../lib/toast-store"
