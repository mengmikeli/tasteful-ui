"use client"

import * as React from "react"

import { cn } from "../lib/cn"
import { composeRefs } from "../lib/refs"
import { bindPointerSheen } from "../lib/sheen"
import { textureDataAttrs, type TextureOwnProps } from "../lib/texture"
import { GlassLensFilter, useGlassLens } from "./glass-lens"
import { TextureLayer, useResolvedTexture } from "./texture"

const TIER_BLUR = {
  1: "var(--tasteful-glass-blur-1)",
  2: "var(--tasteful-glass-blur-2)",
  3: "var(--tasteful-glass-blur-3)",
} as const

export type GlassProps = React.HTMLAttributes<HTMLDivElement> &
  TextureOwnProps & {
    tier?: 1 | 2 | 3
    refraction?: boolean
    sheen?: boolean
  }

const Glass = React.forwardRef<HTMLDivElement, GlassProps>(function Glass(
  {
    tier = 2,
    refraction = false,
    sheen = true,
    texture,
    textureIntensity,
    textureDensity,
    className,
    children,
    ...props
  },
  ref
) {
  const resolved = useResolvedTexture(texture, textureIntensity, textureDensity)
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
      {...textureDataAttrs(resolved)}
      {...props}
    >
      {lens.requested ? (
        <GlassLensFilter id={lens.filterId} scale={lens.scale} />
      ) : null}
      <TextureLayer active={resolved.active} />
      {children}
    </div>
  )
})

const GlassSurface = Glass

export type SurfaceCardProps = React.HTMLAttributes<HTMLDivElement> &
  TextureOwnProps

const SurfaceCard = React.forwardRef<HTMLDivElement, SurfaceCardProps>(
  function SurfaceCard(
    { texture, textureIntensity, textureDensity, className, children, ...props },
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
        className={cn("tasteful-card", className)}
        {...textureDataAttrs(resolved)}
        {...props}
      >
        <TextureLayer active={resolved.active} />
        {children}
      </div>
    )
  }
)

export type WellProps = React.HTMLAttributes<HTMLDivElement> & TextureOwnProps

const Well = React.forwardRef<HTMLDivElement, WellProps>(function Well(
  { texture, textureIntensity, textureDensity, className, children, ...props },
  ref
) {
  const resolved = useResolvedTexture(texture, textureIntensity, textureDensity)
  return (
    <div
      ref={ref}
      className={cn("tasteful-well", className)}
      {...textureDataAttrs(resolved)}
      {...props}
    >
      <TextureLayer active={resolved.active} />
      {children}
    </div>
  )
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
