"use client"

import * as React from "react"
import { bindHold } from "@ui-sdk/core"

import { cn } from "@/lib/utils"

const HOLD_MS = 1100
const DRAIN_MS = 350

type HoldToDeleteProps = {
  idleLabel?: string
  doneLabel?: string
  holdMs?: number
  disabled?: boolean
  onConfirm?: () => void
  className?: string
}

function HoldToDelete({
  idleLabel = "Hold to delete project",
  doneLabel = "Project deleted",
  holdMs = HOLD_MS,
  disabled,
  onConfirm,
  className,
}: HoldToDeleteProps) {
  const ref = React.useRef<HTMLButtonElement>(null)
  const [progress, setProgress] = React.useState(0)
  const [done, setDone] = React.useState(false)
  const [holding, setHolding] = React.useState(false)
  const state = React.useRef({
    p: 0,
    holding: false,
    done: false,
    last: 0,
    raf: 0,
  })

  const render = React.useCallback(() => {
    setProgress(state.current.p)
    setHolding(state.current.holding)
    setDone(state.current.done)
  }, [])

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    const tick = (t: number) => {
      const s = state.current
      const dt = t - s.last
      s.last = t
      s.p += s.holding ? dt / holdMs : -dt / DRAIN_MS
      s.p = Math.max(0, Math.min(1, s.p))
      if (s.p >= 1 && !s.done) {
        s.done = true
        s.holding = false
        onConfirm?.()
      }
      render()
      s.raf = s.done || (!s.holding && s.p === 0) ? 0 : requestAnimationFrame(tick)
    }

    const startLoop = () => {
      const s = state.current
      if (s.done) return
      s.last = performance.now()
      if (!s.raf) s.raf = requestAnimationFrame(tick)
    }

    const unbind = bindHold(el, {
      delay: holdMs,
      disabled: () => Boolean(disabled) || state.current.done,
      onPress: () => {
        if (state.current.done) return false
        state.current.holding = true
        startLoop()
      },
      onHold: () => {
        state.current.p = 1
        state.current.holding = false
        state.current.done = true
        onConfirm?.()
        render()
      },
      onEnd: () => {
        state.current.holding = false
        if (!state.current.done) startLoop()
        render()
      },
    })

    const current = state.current
    return () => {
      unbind()
      if (current.raf) cancelAnimationFrame(current.raf)
    }
  }, [disabled, holdMs, onConfirm, render])

  const remaining = ((1 - progress) * holdMs) / 1000
  const label = done
    ? doneLabel
    : progress > 0
      ? `Deleting in ${remaining.toFixed(1)} s`
      : idleLabel

  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      data-done={done ? "true" : "false"}
      aria-live="polite"
      className={cn(
        "relative isolate h-11 w-full overflow-hidden rounded-lg bg-muted text-sm font-medium text-foreground outline-none select-none",
        "focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50",
        "touch-none",
        className
      )}
      style={{ ["--p" as string]: String(progress) }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 origin-left bg-hold-fill",
          holding ? "opacity-100" : "opacity-90"
        )}
        style={{ transform: `scaleX(${progress})` }}
      />
      <span
        className={cn(
          "relative tabular-nums",
          progress > 0.45 || done ? "text-white" : "text-foreground"
        )}
      >
        {label}
      </span>
    </button>
  )
}

function resetHold(setter: React.Dispatch<React.SetStateAction<number>>) {
  setter((n) => n + 1)
}

export { HoldToDelete, HOLD_MS, resetHold }
