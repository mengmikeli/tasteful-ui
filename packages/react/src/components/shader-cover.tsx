"use client"

/*
 * Optional surface moment. Paper Shaders
 * (https://github.com/paper-design/shaders, Apache-2.0) is pinned at 0.0.84
 * and lazy-loaded. Reduced motion and missing WebGL keep a static wash.
 * Animated textures stay on this cover. At most one live WebGL context
 * runs in a view.
 */

import * as React from "react"

import { cn } from "../lib/cn"
import { prefersReducedMotion, subscribeReducedMotion } from "../lib/media"
import {
  textureDataAttrs,
  type TextureIntensity,
  type TextureName,
} from "../lib/texture"
import { TextureLayer, useResolvedTexture } from "./texture"

export type ShaderCoverVariant = "grain" | "metal"

export type ShaderCoverProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: ShaderCoverVariant
  accent?: string
  texture?: TextureName
  textureIntensity?: TextureIntensity
  textureDensity?: number
  textureAnimated?: boolean
}

type ShaderMods = {
  GrainGradient: React.ComponentType<Record<string, unknown>>
  LiquidMetal: React.ComponentType<Record<string, unknown>>
  Dithering: React.ComponentType<Record<string, unknown>>
  HalftoneDots: React.ComponentType<Record<string, unknown>>
}

const MAX_PIXEL_COUNT = 1280 * 720

let liveCoverCount = 0
const liveCoverListeners = new Set<() => void>()

function notifyLiveCovers() {
  for (const listener of liveCoverListeners) listener()
}

function claimLiveCover() {
  if (liveCoverCount >= 1) return false
  liveCoverCount += 1
  notifyLiveCovers()
  return true
}

function releaseLiveCover() {
  liveCoverCount = Math.max(0, liveCoverCount - 1)
  notifyLiveCovers()
}

function supportsShaderWebGL() {
  if (typeof document === "undefined") return false
  try {
    const canvas = document.createElement("canvas")
    return Boolean(canvas.getContext("webgl2"))
  } catch {
    return false
  }
}

function ShaderCover({
  variant = "grain",
  accent = "#c8f542",
  texture,
  textureIntensity,
  textureDensity,
  textureAnimated,
  className,
  children,
  ...props
}: ShaderCoverProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const resolved = useResolvedTexture(texture, textureIntensity, textureDensity)
  const [mods, setMods] = React.useState<ShaderMods | null>(null)
  const [live, setLive] = React.useState(false)
  const [reduce, setReduce] = React.useState(false)
  const [claimed, setClaimed] = React.useState(false)

  const wantsLive =
    textureAnimated === true ||
    (textureAnimated !== false && texture == null && resolved.texture === "none")

  React.useEffect(() => {
    const node = ref.current
    const sync = () => setReduce(prefersReducedMotion(node))
    sync()
    return subscribeReducedMotion(node, sync)
  }, [])

  React.useEffect(() => {
    if (!wantsLive || reduce) return
    let held = false
    const tryClaim = () => {
      if (held) return
      if (claimLiveCover()) {
        held = true
        setClaimed(true)
      }
    }
    tryClaim()
    liveCoverListeners.add(tryClaim)
    return () => {
      liveCoverListeners.delete(tryClaim)
      if (held) {
        held = false
        releaseLiveCover()
      }
      setClaimed(false)
    }
  }, [reduce, wantsLive])

  React.useEffect(() => {
    if (!wantsLive || reduce || !claimed) return
    // Paper Shaders mounts WebGL2 in an effect and throws if the context is
    // missing. Probe first so the still wash stays up and the error never
    // reaches the Next.js overlay.
    if (!supportsShaderWebGL()) return
    let cancelled = false
    import("@paper-design/shaders-react")
      .then((mod) => {
        if (cancelled) return
        setMods({
          GrainGradient: mod.GrainGradient as ShaderMods["GrainGradient"],
          LiquidMetal: mod.LiquidMetal as ShaderMods["LiquidMetal"],
          Dithering: mod.Dithering as ShaderMods["Dithering"],
          HalftoneDots: mod.HalftoneDots as ShaderMods["HalftoneDots"],
        })
        setLive(true)
      })
      .catch(() => {
        if (!cancelled) setLive(false)
      })
    return () => {
      cancelled = true
    }
  }, [claimed, reduce, wantsLive])

  const Grain = mods?.GrainGradient
  const Metal = mods?.LiquidMetal
  const Dither = mods?.Dithering
  const Halftone = mods?.HalftoneDots
  const showLive = live && !reduce && claimed && wantsLive
  const liveKind =
    resolved.texture === "dither"
      ? "dither"
      : resolved.texture === "halftone"
        ? "halftone"
        : resolved.texture === "metal" || variant === "metal"
          ? "metal"
          : "grain"

  return (
    <div
      ref={ref}
      className={cn("tasteful-shader-cover", className)}
      data-variant={variant}
      data-live={showLive ? "true" : "false"}
      data-texture-animated={textureAnimated ? "true" : undefined}
      {...textureDataAttrs(resolved)}
      {...props}
    >
      <div className="tasteful-shader-fallback" aria-hidden="true" />
      <TextureLayer active={resolved.active} />
      {showLive && liveKind === "grain" && Grain ? (
        <Grain
          className="tasteful-shader-canvas"
          colors={[accent, "#1a1a1a", "#f4f1ea", "#8a8a82"]}
          colorBack="#111111"
          speed={0.18}
          shape="corners"
          softness={0.72}
          intensity={0.28}
          noise={0.22}
          maxPixelCount={MAX_PIXEL_COUNT}
          style={{ width: "100%", height: "100%" }}
        />
      ) : null}
      {showLive && liveKind === "metal" && Metal ? (
        <Metal
          className="tasteful-shader-canvas"
          colorBack="#9a9a9c"
          colorTint={accent}
          speed={0.35}
          scale={0.7}
          repetition={2}
          contour={0.35}
          distortion={0.06}
          softness={0.18}
          angle={70}
          shiftRed={0.18}
          shiftBlue={0.18}
          shape="diamond"
          fit="cover"
          maxPixelCount={MAX_PIXEL_COUNT}
          style={{ width: "100%", height: "100%" }}
        />
      ) : null}
      {showLive && liveKind === "dither" && Dither ? (
        <Dither
          className="tasteful-shader-canvas"
          colorBack="#0a0a0a"
          colorFront={accent}
          type="8x8"
          size={2}
          shape="warp"
          speed={0.22}
          maxPixelCount={MAX_PIXEL_COUNT}
          style={{ width: "100%", height: "100%" }}
        />
      ) : null}
      {showLive && liveKind === "halftone" && Halftone ? (
        <Halftone
          className="tasteful-shader-canvas"
          image="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%23c8f542'/%3E%3Cstop offset='1' stop-color='%23111111'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' fill='url(%23g)'/%3E%3C/svg%3E"
          colorBack="#0a0a0a"
          colorFront={accent}
          size={0.42}
          radius={1.1}
          contrast={0.4}
          speed={0.12}
          maxPixelCount={MAX_PIXEL_COUNT}
          style={{ width: "100%", height: "100%" }}
        />
      ) : null}
      {children ? <div className="tasteful-shader-copy">{children}</div> : null}
    </div>
  )
}

export { ShaderCover }
