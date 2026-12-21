"use client"

import * as React from "react"

import { cn } from "../lib/cn"

export type SearchCapsuleProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label?: string
  onClear?: () => void
}

const SearchCapsule = React.forwardRef<HTMLInputElement, SearchCapsuleProps>(
  function SearchCapsule(
    {
      label = "Search",
      className,
      value,
      defaultValue,
      onChange,
      onClear,
      id,
      ...props
    },
    ref
  ) {
    const generatedId = React.useId()
    const inputId = id ?? generatedId
    const [uncontrolled, setUncontrolled] = React.useState(
      String(defaultValue ?? "")
    )
    const current = value !== undefined ? String(value) : uncontrolled

    return (
      <div className={cn("tasteful-search", className)}>
        <label className="tasteful-sr-only" htmlFor={inputId}>
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          type="search"
          value={current}
          className="tasteful-search-input"
          onChange={(event) => {
            if (value === undefined) setUncontrolled(event.target.value)
            onChange?.(event)
          }}
          {...props}
        />
        {current ? (
          <button
            type="button"
            className="tasteful-search-clear"
            aria-label="Clear search"
            onClick={() => {
              if (value === undefined) setUncontrolled("")
              onClear?.()
            }}
          >
            ×
          </button>
        ) : null}
      </div>
    )
  }
)

export type StatWellProps = React.HTMLAttributes<HTMLDivElement> & {
  stats: { label: string; value: React.ReactNode }[]
}

const StatWell = React.forwardRef<HTMLDivElement, StatWellProps>(
  function StatWell({ stats, className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn("tasteful-stat-well", className)}
        {...props}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="tasteful-stat">
            <span className="tasteful-stat-value">{stat.value}</span>
            <span className="tasteful-stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    )
  }
)

export type ChipProps = React.HTMLAttributes<HTMLSpanElement>

const Chip = React.forwardRef<HTMLSpanElement, ChipProps>(function Chip(
  { className, ...props },
  ref
) {
  return <span ref={ref} className={cn("tasteful-chip", className)} {...props} />
})

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "new"
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { tone = "default", className, children, ...props },
  ref
) {
  return (
    <span
      ref={ref}
      data-tone={tone}
      className={cn("tasteful-badge", className)}
      {...props}
    >
      {tone === "new" && children == null ? "New" : children}
    </span>
  )
})

export { SearchCapsule, StatWell, Chip, Badge }
