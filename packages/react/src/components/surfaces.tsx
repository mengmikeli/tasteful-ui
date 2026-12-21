"use client"

import * as React from "react"

import { cn } from "../lib/cn"

export type GlassProps = React.HTMLAttributes<HTMLDivElement> & {
  tier?: 1 | 2 | 3
}

const Glass = React.forwardRef<HTMLDivElement, GlassProps>(function Glass(
  { tier = 2, className, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      data-tier={tier}
      className={cn("tasteful-glass", className)}
      {...props}
    />
  )
})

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

export { Glass, SurfaceCard, Well, WellRow }
