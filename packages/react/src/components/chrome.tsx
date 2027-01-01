"use client"

import * as React from "react"

import { cn } from "../lib/cn"
import { textureDataAttrs, type TextureOwnProps } from "../lib/texture"
import { TextureLayer, useResolvedTexture } from "./texture"

export type SearchCapsuleProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
> &
  TextureOwnProps & {
    label?: string
    onClear?: () => void
    shortcut?: string
  }

function SearchGlyph() {
  return (
    <span className="tasteful-search-icon" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none">
        <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M10.2 10.2 13.2 13.2"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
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
      shortcut,
      id,
      texture,
      textureIntensity,
      textureDensity,
      ...props
    },
    ref
  ) {
    const resolved = useResolvedTexture(
      texture,
      textureIntensity,
      textureDensity
    )
    const generatedId = React.useId()
    const inputId = id ?? generatedId
    const [uncontrolled, setUncontrolled] = React.useState(
      String(defaultValue ?? "")
    )
    const current = value !== undefined ? String(value) : uncontrolled
    const showShortcut = Boolean(shortcut) && !current

    return (
      <div
        className={cn("tasteful-search", className)}
        data-shortcut={showShortcut ? "true" : undefined}
        {...textureDataAttrs(resolved)}
      >
        <label className="tasteful-sr-only" htmlFor={inputId}>
          {label}
        </label>
        <SearchGlyph />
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
            <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
              <path
                d="M3 3l6 6M9 3 3 9"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        ) : showShortcut ? (
          <kbd className="tasteful-search-kbd">{shortcut}</kbd>
        ) : null}
      </div>
    )
  }
)

export type StatWellProps = React.HTMLAttributes<HTMLDivElement> &
  TextureOwnProps & {
    stats: { label: string; value: React.ReactNode }[]
  }

const StatWell = React.forwardRef<HTMLDivElement, StatWellProps>(
  function StatWell(
    { stats, className, texture, textureIntensity, textureDensity, ...props },
    ref
  ) {
    const resolved = useResolvedTexture(
      texture,
      textureIntensity,
      textureDensity
    )
    return (
      <div
        ref={ref}
        className={cn("tasteful-stat-well", className)}
        {...textureDataAttrs(resolved)}
        {...props}
      >
        <TextureLayer active={resolved.active} />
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
