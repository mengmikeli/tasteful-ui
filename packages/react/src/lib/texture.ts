export const TEXTURES = [
  "none",
  "grain",
  "dither",
  "halftone",
  "metal",
  "emboss",
  "scanline",
  "hatch",
  "stipple",
  "contour",
  "engrave",
] as const

export type TextureName = (typeof TEXTURES)[number]

export const TEXTURE_INTENSITIES = ["subtle", "medium", "bold"] as const

export type TextureIntensity = (typeof TEXTURE_INTENSITIES)[number]

export const TEXTURE_DENSITY_STOPS = [10, 30, 50, 70, 90] as const

export type TextureDensityStop = (typeof TEXTURE_DENSITY_STOPS)[number]

export type TextureOwnProps = {
  texture?: TextureName
  textureIntensity?: TextureIntensity
  /** Continuous 0–1 density. Wins over intensity when set. */
  textureDensity?: number
}

export type ResolvedTexture = {
  texture: TextureName
  intensity: TextureIntensity
  density: number
  stop: TextureDensityStop
  active: boolean
}

const INTENSITY_DENSITY: Record<TextureIntensity, number> = {
  subtle: 0.3,
  medium: 0.5,
  bold: 0.7,
}

export function clampDensity(value: number) {
  if (!Number.isFinite(value)) return 0.3
  return Math.min(1, Math.max(0, value))
}

export function densityStop(density: number): TextureDensityStop {
  const pct = clampDensity(density) * 100
  let best: TextureDensityStop = 10
  let dist = Infinity
  for (const stop of TEXTURE_DENSITY_STOPS) {
    const next = Math.abs(stop - pct)
    if (next < dist) {
      best = stop
      dist = next
    }
  }
  return best
}

export function intensityFromDensity(density: number): TextureIntensity {
  const stop = densityStop(density)
  if (stop <= 30) return "subtle"
  if (stop <= 50) return "medium"
  return "bold"
}

export function resolveTexture(
  texture: TextureName | undefined,
  intensity: TextureIntensity | undefined,
  density: number | undefined,
  fallbackTexture: TextureName = "none",
  fallbackIntensity: TextureIntensity = "subtle",
  fallbackDensity?: number
): ResolvedTexture {
  const resolved = texture ?? fallbackTexture
  const resolvedIntensity = intensity ?? fallbackIntensity
  const resolvedDensity = clampDensity(
    density ?? fallbackDensity ?? INTENSITY_DENSITY[resolvedIntensity]
  )
  return {
    texture: resolved,
    intensity:
      density != null ? intensityFromDensity(resolvedDensity) : resolvedIntensity,
    density: resolvedDensity,
    stop: densityStop(resolvedDensity),
    active: resolved !== "none",
  }
}

export function textureDataAttrs(resolved: ResolvedTexture) {
  if (!resolved.active) return {}
  return {
    "data-texture": resolved.texture,
    "data-texture-intensity": resolved.intensity,
    "data-texture-density": String(resolved.stop),
  } as const
}
