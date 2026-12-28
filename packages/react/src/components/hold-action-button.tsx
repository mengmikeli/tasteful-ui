"use client"

import * as React from "react"
import { bindHold } from "@ui-sdk/core"

import { cn } from "../lib/cn"
import { composeRefs } from "../lib/refs"

export type HoldActionButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onClick"
> & {
  holdDelay?: number
  holdDuration?: number
  drainMs?: number
  tapLabel?: React.ReactNode
  holdLabel?: React.ReactNode
  doneLabel?: React.ReactNode
  onTap?: () => void
  onHold?: () => void
  onHoldProgress?: (progress: number) => void
}

const HoldActionButton = React.forwardRef<
  HTMLButtonElement,
  HoldActionButtonProps
>(function HoldActionButton(
  {
    holdDelay = 120,
    holdDuration = 480,
    drainMs = 280,
    tapLabel = "Tap",
    holdLabel = "Keep holding",
    doneLabel = "Done",
    onTap,
    onHold,
    onHoldProgress,
    disabled,
    className,
    onKeyDown,
    onPointerDown,
    ...props
  },
  forwardedRef
) {
  const innerRef = React.useRef<HTMLButtonElement>(null)
  const [progress, setProgress] = React.useState(0)
  const [holding, setHolding] = React.useState(false)
  const [done, setDone] = React.useState(false)
  const state = React.useRef({
    p: 0,
    holding: false,
    done: false,
    last: 0,
    raf: 0,
    started: 0,
    shift: false,
  })

  const render = React.useCallback(() => {
    setProgress(state.current.p)
    setHolding(state.current.holding)
    setDone(state.current.done)
    onHoldProgress?.(state.current.p)
  }, [onHoldProgress])

  const fireHold = React.useCallback(() => {
    const s = state.current
    if (s.done) return
    s.p = 1
    s.holding = false
    s.done = true
    onHold?.()
    render()
  }, [onHold, render])

  React.useEffect(() => {
    const el = innerRef.current
    if (!el) return

    const tick = (t: number) => {
      const s = state.current
      const dt = t - s.last
      s.last = t
      if (s.holding) {
        const elapsed = t - s.started
        if (elapsed >= holdDelay) {
          s.p = Math.min(1, (elapsed - holdDelay) / holdDuration)
        }
      } else {
        s.p = Math.max(0, s.p - dt / drainMs)
      }
      if (s.p >= 1 && !s.done) fireHold()
      render()
      s.raf =
        s.done || (!s.holding && s.p === 0) ? 0 : requestAnimationFrame(tick)
    }

    const startLoop = () => {
      const s = state.current
      if (s.done) return
      s.last = performance.now()
      if (!s.raf) s.raf = requestAnimationFrame(tick)
    }

    const unbind = bindHold(el, {
      delay: holdDelay + holdDuration,
      disabled: () => Boolean(disabled) || state.current.done,
      onPress: (details) => {
        if (state.current.done) return false
        const event = details.event
        const shift =
          "shiftKey" in event ? Boolean((event as KeyboardEvent).shiftKey) : false
        state.current.shift = shift
        if (shift) {
          fireHold()
          return false
        }
        state.current.holding = true
        state.current.started = performance.now()
        startLoop()
      },
      onHold: () => {
        fireHold()
      },
      onEnd: (details) => {
        const s = state.current
        s.holding = false
        if (!s.done && !details.held && s.p < 0.08 && !details.canceled) {
          onTap?.()
        }
        if (!s.done) startLoop()
        render()
      },
    })

    const current = state.current
    return () => {
      unbind()
      if (current.raf) cancelAnimationFrame(current.raf)
    }
  }, [
    disabled,
    drainMs,
    fireHold,
    holdDelay,
    holdDuration,
    onTap,
    render,
  ])

  const label = done
    ? doneLabel
    : progress > 0 || holding
      ? holdLabel
      : tapLabel

  return (
    <button
      ref={composeRefs(innerRef, forwardedRef)}
      type="button"
      disabled={disabled}
      data-done={done ? "true" : "false"}
      data-holding={holding ? "true" : "false"}
      aria-live="polite"
      className={cn("tasteful-hold tasteful-focusable", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (
          event.shiftKey &&
          (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault()
          fireHold()
        }
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        if (event.shiftKey) {
          event.preventDefault()
          fireHold()
        }
      }}
      {...props}
    >
      <span
        aria-hidden="true"
        className="tasteful-hold-fill"
        style={{ transform: `scaleX(${progress})` }}
      />
      <span className="tasteful-hold-label">{label}</span>
    </button>
  )
})

export type HoldToDeleteButtonProps = Omit<
  HoldActionButtonProps,
  "tapLabel" | "holdLabel" | "doneLabel" | "onTap" | "onHold"
> & {
  idleLabel?: string
  doneLabel?: string
  onConfirm?: () => void
}

const HoldToDeleteButton = React.forwardRef<
  HTMLButtonElement,
  HoldToDeleteButtonProps
>(function HoldToDeleteButton(
  {
    idleLabel = "Hold to delete",
    doneLabel = "Deleted",
    holdDelay = 0,
    holdDuration = 1000,
    onConfirm,
    className,
    ...props
  },
  ref
) {
  return (
    <HoldActionButton
      ref={ref}
      holdDelay={holdDelay}
      holdDuration={holdDuration}
      tapLabel={idleLabel}
      holdLabel="Keep holding to delete"
      doneLabel={doneLabel}
      onHold={onConfirm}
      className={cn("tasteful-hold-danger", className)}
      {...props}
    />
  )
})

export { HoldActionButton, HoldToDeleteButton }
export { HoldToDeleteButton as HoldToDelete }
