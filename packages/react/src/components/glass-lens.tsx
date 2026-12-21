"use client"

import * as React from "react"

import {
  glassLensDisplacementMap,
  lensFilterValue,
  supportsBackdropSvgFilter,
} from "../lib/lens"
import {
  prefersReducedMotion,
  prefersReducedTransparency,
} from "../lib/media"

export type GlassLensFilterProps = {
  id?: string
  scale?: number
}

function GlassLensFilter({ id, scale = 11 }: GlassLensFilterProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const filterId = id ?? `tasteful-lens-${generatedId}`
  const map = glassLensDisplacementMap()

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      className="tasteful-glass-lens"
    >
      <filter
        id={filterId}
        x="-12%"
        y="-12%"
        width="124%"
        height="124%"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={map}
          result="tasteful-lens-map"
          preserveAspectRatio="none"
          x="0"
          y="0"
          width="100%"
          height="100%"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="tasteful-lens-map"
          scale={scale}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  )
}

function useGlassLens(
  enabled: boolean | undefined,
  hostRef: React.RefObject<HTMLElement | null>,
  blur: string,
  saturate: string,
  scale = 11
) {
  const reactId = React.useId().replace(/:/g, "")
  const filterId = `tasteful-lens-${reactId}`
  const [active, setActive] = React.useState(false)

  React.useEffect(() => {
    const host = hostRef.current
    if (!enabled || !host) {
      setActive(false)
      host?.style.removeProperty("backdrop-filter")
      host?.style.removeProperty("-webkit-backdrop-filter")
      host?.removeAttribute("data-refraction")
      return
    }

    const sync = () => {
      const allowed =
        supportsBackdropSvgFilter() &&
        !prefersReducedMotion(host) &&
        !prefersReducedTransparency(host)
      setActive(allowed)
      if (!allowed) {
        host.style.removeProperty("backdrop-filter")
        host.style.removeProperty("-webkit-backdrop-filter")
        host.setAttribute("data-refraction", "fallback")
        return
      }
      const value = lensFilterValue(filterId, blur, saturate)
      host.style.setProperty("backdrop-filter", value)
      host.style.setProperty("-webkit-backdrop-filter", value)
      host.setAttribute("data-refraction", "true")
    }

    sync()
    const motion =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    const transparency =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-transparency: reduce)")
        : null
    motion?.addEventListener("change", sync)
    transparency?.addEventListener("change", sync)
    const observer =
      typeof MutationObserver === "undefined"
        ? null
        : new MutationObserver(sync)
    observer?.observe(document.documentElement, {
      attributes: true,
      subtree: true,
      attributeFilter: [
        "data-tasteful-reduced-motion",
        "data-tasteful-reduced-transparency",
      ],
    })
    return () => {
      motion?.removeEventListener("change", sync)
      transparency?.removeEventListener("change", sync)
      observer?.disconnect()
      host.style.removeProperty("backdrop-filter")
      host.style.removeProperty("-webkit-backdrop-filter")
    }
  }, [blur, enabled, filterId, hostRef, saturate])

  return {
    active,
    filterId,
    scale,
    requested: Boolean(enabled),
  }
}

export { GlassLensFilter, useGlassLens }
