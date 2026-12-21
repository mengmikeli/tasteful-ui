"use client"

import * as React from "react"

import { cn } from "../lib/cn"
import { composeRefs } from "../lib/refs"
import { bindPointerSheen } from "../lib/sheen"
import { GlassLensFilter, useGlassLens } from "./glass-lens"

const TIER_BLUR = {
  1: "var(--tasteful-glass-blur-1)",
  2: "var(--tasteful-glass-blur-2)",
  3: "var(--tasteful-glass-blur-3)",
} as const

export type GlassProps = React.HTMLAttributes<HTMLDivElement> & {
  tier?: 1 | 2 | 3
  refraction?: boolean
  sheen?: boolean
}

const Glass = React.forwardRef<HTMLDivElement, GlassProps>(function Glass(
  {
    tier = 2,
    refraction = false,
    sheen = true,
    className,
    children,
    ...props
  },
  ref
) {
  const innerRef = React.useRef<HTMLDivElement | null>(null)
  const lens = useGlassLens(
    refraction,
    innerRef,
    TIER_BLUR[tier],
    "var(--tasteful-glass-saturate)",
    tier === 3 ? 13 : 10
  )

  React.useEffect(() => {
    const node = innerRef.current
    if (!node || !sheen) return
    return bindPointerSheen(node)
  }, [sheen])

  return (
    <div
      ref={composeRefs(innerRef, ref)}
      data-tier={tier}
      data-sheen={sheen ? "true" : "false"}
      data-refraction={
        refraction ? (lens.active ? "true" : "fallback") : undefined
      }
      className={cn("tasteful-glass", className)}
      {...props}
    >
      {lens.requested ? (
        <GlassLensFilter id={lens.filterId} scale={lens.scale} />
      ) : null}
      {children}
    </div>
  )
})

const GlassSurface = Glass

const SurfaceCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function SurfaceCard({ className, ...props }, ref) {
  return (
    <div ref={ref} className={cn("tasteful-card", className)} {...props} />
  )
})

const Well = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function Well({ className, ...props }, ref) {
  return <div ref={ref} className={cn("tasteful-well", className)} {...props} />
})

const WellRow = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function WellRow({ className, ...props }, ref) {
  return (
    <div ref={ref} className={cn("tasteful-well-row", className)} {...props} />
  )
})

export { Glass, GlassSurface, SurfaceCard, Well, WellRow }
