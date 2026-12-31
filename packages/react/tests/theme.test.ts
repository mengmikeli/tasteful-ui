import { describe, expect, it } from "vitest"

import {
  contrastRatio,
  generateAccentTheme,
} from "../src/lib/theme"

describe("generateAccentTheme", () => {
  it("builds AA button contrast from a pale accent", () => {
    const theme = generateAccentTheme("#c8f542", "light")
    const button = theme.checks.find((item) => item.name === "Button label on accent")
    expect(theme.accent).toBe("#c8f542")
    expect(theme.adjusted).toBe(false)
    expect(theme.hairline).toBe(true)
    expect(theme.tokens["--tasteful-button-fg"]).toBe("#141414")
    expect(button?.aa).toBe(true)
    expect(contrastRatio(theme.tokens["--tasteful-button-fg"], theme.tokens["--tasteful-button-bg"])).toBeGreaterThanOrEqual(4.5)
  })

  it("keeps dark-mode tokens readable on ink surfaces", () => {
    const theme = generateAccentTheme("#7c3aed", "dark")
    expect(theme.mode).toBe("dark")
    expect(theme.checks.every((item) => item.ratio > 1)).toBe(true)
    expect(theme.tokens["--tasteful-chart-5"]).toMatch(/^#/)
  })
})
