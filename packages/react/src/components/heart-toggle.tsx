"use client"

import * as React from "react"

import { cn } from "../lib/cn"
import { StableLabel } from "./stable-label"

export type HeartState = "default" | "liked" | "adopted"

export type HeartToggleProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onChange"
> & {
  state?: HeartState
  defaultState?: HeartState
  holdMs?: number
  labels?: { default: string; liked: string; adopted: string }
  onStateChange?: (state: HeartState) => void
  onAction?: (next: HeartState, previous: HeartState) => void | Promise<void>
  onError?: (error: unknown, rollback: HeartState) => void
}

const DEFAULT_LABELS = {
  default: "Like",
  liked: "Liked",
  adopted: "Adopted",
}

function HeartGlyph() {
  return (
    <span className="tasteful-heart-glyph" aria-hidden="true">
      <span className="tasteful-heart-burst" />
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12.02 20.2S5.2 15.86 5.2 11.05c0-2.42 1.78-4.2 4.02-4.2 1.28 0 2.38.62 2.8 1.58.42-.96 1.52-1.58 2.8-1.58 2.24 0 4.02 1.78 4.02 4.2 0 4.81-6.82 9.15-6.82 9.15z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          className="tasteful-heart-fill-path"
          d="M12.02 20.2S5.2 15.86 5.2 11.05c0-2.42 1.78-4.2 4.02-4.2 1.28 0 2.38.62 2.8 1.58.42-.96 1.52-1.58 2.8-1.58 2.24 0 4.02 1.78 4.02 4.2 0 4.81-6.82 9.15-6.82 9.15z"
        />
      </svg>
    </span>
  )
}

const HeartToggle = React.forwardRef<HTMLButtonElement, HeartToggleProps>(
  function HeartToggle(
    {
      state,
      defaultState = "default",
      holdMs = 600,
      labels = DEFAULT_LABELS,
      onStateChange,
      onAction,
      onError,
      className,
      disabled,
      ...props
    },
    ref
  ) {
    const [uncontrolled, setUncontrolled] = React.useState(defaultState)
    const current = state ?? uncontrolled
    const holdTimer = React.useRef(0)
    const holding = React.useRef(false)
    const pointerGesture = React.useRef(false)
    const skipTap = React.useRef(false)
    const [progress, setProgress] = React.useState(0)
    const raf = React.useRef(0)
    const started = React.useRef(0)

    const commit = React.useCallback(
      async (next: HeartState) => {
        const previous = current
        if (state === undefined) setUncontrolled(next)
        onStateChange?.(next)
        try {
          await onAction?.(next, previous)
        } catch (error) {
          if (state === undefined) setUncontrolled(previous)
          onStateChange?.(previous)
          onError?.(error, previous)
        }
      },
      [current, onAction, onError, onStateChange, state]
    )

    const tap = () => {
      if (disabled) return
      if (current === "default") void commit("liked")
      else if (current === "liked") void commit("default")
      else void commit("liked")
    }

    const adopt = () => {
      if (disabled) return
      void commit(current === "adopted" ? "liked" : "adopted")
    }

    const startHold = () => {
      holding.current = true
      started.current = performance.now()
      const tick = (t: number) => {
        if (!holding.current) return
        const p = Math.min(1, (t - started.current) / holdMs)
        setProgress(p)
        if (p >= 1) {
          holding.current = false
          setProgress(0)
          adopt()
          return
        }
        raf.current = requestAnimationFrame(tick)
      }
      raf.current = requestAnimationFrame(tick)
    }

    const endHold = (firedTap: boolean) => {
      const heldLongEnough =
        holding.current && performance.now() - started.current >= holdMs
      holding.current = false
      if (raf.current) cancelAnimationFrame(raf.current)
      window.clearTimeout(holdTimer.current)
      setProgress(0)
      if (heldLongEnough) return
      if (firedTap) tap()
    }

    const index = current === "default" ? 0 : current === "liked" ? 1 : 2

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={current !== "default"}
        data-state={current}
        disabled={disabled}
        className={cn("tasteful-heart tasteful-focusable", className)}
        onPointerDown={(event) => {
          pointerGesture.current = true
          if (event.shiftKey) {
            event.preventDefault()
            skipTap.current = true
            adopt()
            return
          }
          startHold()
        }}
        onClick={(event) => {
          if (event.shiftKey) {
            event.preventDefault()
            if (!pointerGesture.current) adopt()
            pointerGesture.current = false
            return
          }
          if (!pointerGesture.current) tap()
          pointerGesture.current = false
        }}
        onPointerUp={() => {
          if (skipTap.current) {
            skipTap.current = false
          } else {
            endHold(true)
          }
          window.setTimeout(() => {
            pointerGesture.current = false
          }, 0)
        }}
        onPointerLeave={() => {
          if (holding.current) endHold(false)
        }}
        onPointerCancel={() => {
          if (holding.current) endHold(false)
          pointerGesture.current = false
        }}
        onKeyDown={(event) => {
          if (event.shiftKey && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault()
            adopt()
          }
        }}
        {...props}
      >
        <span
          aria-hidden="true"
          className="tasteful-heart-fill"
          style={{ transform: `scaleX(${progress})` }}
        />
        <HeartGlyph />
        <StableLabel
          className="tasteful-heart-label"
          labels={[labels.default, labels.liked, labels.adopted]}
          index={index}
        />
      </button>
    )
  }
)

export { HeartToggle }
