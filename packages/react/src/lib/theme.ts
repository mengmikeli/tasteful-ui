import chroma from "chroma-js"

export type AccentMode = "light" | "dark"

export type ContrastCheck = {
  name: string
  foreground: string
  background: string
  ratio: number
  min: number
  aa: boolean
  aaa: boolean
}

export type AccentTheme = {
  accent: string
  mode: AccentMode
  tokens: Record<string, string>
  checks: ContrastCheck[]
  adjusted: boolean
  hairline: boolean
}

const AA = 4.5
const AAA = 7
const UI = 3

function hex(color: chroma.Color) {
  return color.hex()
}

function ratio(a: string, b: string) {
  return chroma.contrast(a, b)
}

function check(
  name: string,
  foreground: string,
  background: string,
  min = AA
): ContrastCheck {
  const value = ratio(foreground, background)
  return {
    name,
    foreground,
    background,
    ratio: Math.round(value * 100) / 100,
    min,
    aa: value >= min,
    aaa: value >= AAA,
  }
}

function readableOn(background: string) {
  const light = "#fafafa"
  const dark = "#141414"
  return ratio(light, background) >= ratio(dark, background) ? light : dark
}

function nudgeUntilLabelReadable(accent: chroma.Color, mode: AccentMode) {
  let next = accent
  let adjusted = false
  for (let i = 0; i < 28; i++) {
    const fill = hex(next)
    const fg = readableOn(fill)
    if (ratio(fg, fill) >= AA) {
      return { color: next, adjusted }
    }
    next = mode === "dark" ? next.brighten(0.12) : next.darken(0.12)
    adjusted = true
  }
  return { color: next, adjusted }
}

/**
 * Build a small, contrast-checked token set from one accent.
 * Uses chroma-js (BSD-3-Clause AND Apache-2.0 ColorBrewer scales).
 * Pale fills keep their hue and pick a dark label; they do not get
 * crushed into olive just to sit on a white page.
 */
export function generateAccentTheme(
  accentInput: string,
  mode: AccentMode = "light"
): AccentTheme {
  const parsed = chroma.valid(accentInput) ? chroma(accentInput) : chroma("#c8f542")
  const { color, adjusted } = nudgeUntilLabelReadable(parsed, mode)
  const accent = hex(color)
  const accentForeground = readableOn(accent)
  const surface = mode === "dark" ? "#111111" : "#ffffff"
  const text = mode === "dark" ? "#f5f5f5" : "#141414"
  const muted = mode === "dark" ? "#a1a1aa" : "#52525b"
  const soft = hex(chroma.mix(accent, surface, mode === "dark" ? 0.82 : 0.88, "lab"))
  const hover = hex(mode === "dark" ? color.brighten(0.25) : color.darken(0.25))
  const hairline = ratio(accent, surface) < UI
  const scale = chroma
    .scale([
      chroma.mix(accent, surface, 0.72, "lab"),
      accent,
      chroma.mix(accent, text, 0.35, "lab"),
    ])
    .mode("lab")
    .colors(5)

  const tokens: Record<string, string> = {
    "--tasteful-accent": accent,
    "--tasteful-accent-soft": soft,
    "--tasteful-button-bg": accent,
    "--tasteful-button-fg": accentForeground,
    "--tasteful-button-hover": hover,
    "--tasteful-focus-ring": hex(chroma(accent).alpha(mode === "dark" ? 0.45 : 0.35)),
    "--tasteful-focus-halo": hex(chroma(accent).alpha(mode === "dark" ? 0.16 : 0.12)),
    "--tasteful-heart": accent,
    "--tasteful-chart-1": scale[0],
    "--tasteful-chart-2": scale[1],
    "--tasteful-chart-3": scale[2],
    "--tasteful-chart-4": scale[3],
    "--tasteful-chart-5": scale[4],
  }

  const checks = [
    check("Button label on accent", accentForeground, accent, AA),
    check("Accent fill on surface", accent, surface, UI),
    check("Body text on surface", text, surface, AA),
    check("Muted text on surface", muted, surface, AA),
    check("Accent on soft wash", accent, soft, UI),
  ]

  return { accent, mode, tokens, checks, adjusted, hairline }
}

export function applyAccentTheme(target: HTMLElement, theme: AccentTheme) {
  for (const [name, value] of Object.entries(theme.tokens)) {
    target.style.setProperty(name, value)
  }
  target.dataset.tastefulHairline = theme.hairline ? "true" : "false"
}

export function clearAccentTheme(target: HTMLElement, theme: AccentTheme) {
  for (const name of Object.keys(theme.tokens)) {
    target.style.removeProperty(name)
  }
  delete target.dataset.tastefulHairline
}

export function contrastRatio(foreground: string, background: string) {
  return ratio(foreground, background)
}
