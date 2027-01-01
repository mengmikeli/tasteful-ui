"use client"

/*
 * Optional surface moment. Paper Shaders
 * (https://github.com/paper-design/shaders, Apache-2.0) is pinned at 0.0.84
 * and lazy-loaded. Reduced motion and missing WebGL keep a static wash.
 */

import * as React from "react"

import { cn } from "../lib/cn"
import { prefersReducedMotion, subscribeReducedMotion } from "../lib/media"

export type ShaderCoverVariant = "grain" | "metal"

export type ShaderCoverProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: ShaderCoverVariant
  accent?: string
}

type ShaderMods = {
  GrainGradient: React.ComponentType<Record<string, unknown>>
  LiquidMetal: React.ComponentType<Record<string, unknown>>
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
  className,
  children,
  ...props
}: ShaderCoverProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [mods, setMods] = React.useState<ShaderMods | null>(null)
  const [live, setLive] = React.useState(false)
  const [reduce, setReduce] = React.useState(false)

  React.useEffect(() => {
    const node = ref.current
    const sync = () => setReduce(prefersReducedMotion(node))
    sync()
    return subscribeReducedMotion(node, sync)
  }, [])

  React.useEffect(() => {
    if (reduce) return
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
        })
        setLive(true)
      })
      .catch(() => {
        if (!cancelled) setLive(false)
      })
    return () => {
      cancelled = true
    }
  }, [reduce])

  const Grain = mods?.GrainGradient
  const Metal = mods?.LiquidMetal
  const showLive = live && !reduce

  return (
    <div
      ref={ref}
      className={cn("tasteful-shader-cover", className)}
      data-variant={variant}
      data-live={showLive ? "true" : "false"}
      {...props}
    >
      <div className="tasteful-shader-fallback" aria-hidden="true" />
      {showLive && variant === "grain" && Grain ? (
        <Grain
          className="tasteful-shader-canvas"
          colors={[accent, "#1a1a1a", "#f4f1ea", "#8a8a82"]}
          colorBack="#111111"
          speed={0.18}
          shape="corners"
          softness={0.72}
          intensity={0.28}
          noise={0.22}
          style={{ width: "100%", height: "100%" }}
        />
      ) : null}
      {showLive && variant === "metal" && Metal ? (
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
          style={{ width: "100%", height: "100%" }}
        />
      ) : null}
      {children ? <div className="tasteful-shader-copy">{children}</div> : null}
    </div>
  )
}

export { ShaderCover }
