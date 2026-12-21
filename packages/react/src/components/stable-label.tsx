"use client"

import * as React from "react"

import { cn } from "../lib/cn"

export type StableLabelProps = React.HTMLAttributes<HTMLSpanElement> & {
  labels: readonly React.ReactNode[]
  index?: number
  defaultIndex?: number
}

const StableLabel = React.forwardRef<HTMLSpanElement, StableLabelProps>(
  function StableLabel(
    { labels, index, defaultIndex = 0, className, ...props },
    ref
  ) {
    const current = index ?? defaultIndex
    return (
      <span
        ref={ref}
        className={cn("tasteful-stable", className)}
        {...props}
      >
        {labels.map((label, i) => (
          <span
            key={i}
            className="tasteful-stable-slot"
            data-on={i === current ? "true" : "false"}
            aria-hidden={i === current ? undefined : true}
          >
            {label}
          </span>
        ))}
      </span>
    )
  }
)

export type StableLabelButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  labels: readonly string[]
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  icon?: React.ReactNode
}

const StableLabelButton = React.forwardRef<
  HTMLButtonElement,
  StableLabelButtonProps
>(function StableLabelButton(
  {
    labels,
    index,
    defaultIndex = 0,
    onIndexChange,
    icon,
    className,
    onClick,
    type = "button",
    ...props
  },
  ref
) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultIndex)
  const current = index ?? uncontrolled
  const label = labels[current] ?? labels[0]

  return (
    <button
      ref={ref}
      type={type}
      className={cn("tasteful-stable-btn tasteful-focusable", className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        const next = (current + 1) % labels.length
        if (index === undefined) setUncontrolled(next)
        onIndexChange?.(next)
      }}
      {...props}
    >
      {icon}
      <StableLabel labels={labels} index={current} aria-hidden="true" />
      <span className="tasteful-sr-only">{label}</span>
    </button>
  )
})

export { StableLabel, StableLabelButton }
