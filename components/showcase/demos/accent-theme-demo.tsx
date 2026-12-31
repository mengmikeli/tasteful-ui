"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import { CompareGrid, Panel } from "@/components/showcase/demo-section"
import {
  applyAccentTheme,
  contrastRatio,
  generateAccentTheme,
} from "@tasteful-ui/react/theme"

const PRESETS = ["#c8f542", "#7c3aed", "#e11d48", "#0ea5e9"]

function accentNote(theme: ReturnType<typeof generateAccentTheme>) {
  if (theme.adjusted) {
    return "The raw accent could not carry a readable label, so the fill moved until contrast passed."
  }
  if (theme.hairline) {
    return `${theme.accent} stays as picked. The label uses the higher-contrast type color, and a hairline keeps the pale fill visible on the page.`
  }
  return "Label color is chosen from measured contrast, not assumed white."
}

function useMounted() {
  return React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
}

function AccentThemeDemo() {
  const [accent, setAccent] = React.useState("#c8f542")
  const tastefulRef = React.useRef<HTMLDivElement>(null)
  const { resolvedTheme } = useTheme()
  const mounted = useMounted()

  // Server HTML and the hydration render must match. next-themes only knows
  // the resolved theme in the browser, so contrast copy stays on the light
  // tokens until the client snapshot is available.
  const mode = mounted && resolvedTheme === "dark" ? "dark" : "light"
  const theme = generateAccentTheme(accent, mode)
  const stockContrast = Math.round(contrastRatio("#ffffff", accent) * 100) / 100

  React.useEffect(() => {
    const node = tastefulRef.current
    if (!node) return
    applyAccentTheme(node, generateAccentTheme(accent, mode))
  }, [accent, mode])

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="text-sm text-muted-foreground" htmlFor="accent-pick">
          Accent
        </label>
        <input
          id="accent-pick"
          type="color"
          value={accent}
          onChange={(event) => setAccent(event.target.value)}
          className="h-8 w-10 cursor-pointer rounded-full border bg-transparent p-0"
        />
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            className="h-8 rounded-full border px-3 font-mono text-xs"
            onClick={() => setAccent(preset)}
          >
            {preset}
          </button>
        ))}
      </div>
      <CompareGrid>
        <Panel label="Stock" hint="raw hex, white label">
          <div className="flex min-h-44 flex-col justify-center gap-4">
            <button
              type="button"
              className="h-8 w-max rounded-lg px-3 text-sm text-white"
              style={{ background: accent }}
            >
              Save changes
            </button>
            <p className="text-xs text-muted-foreground">
              White on this fill: {stockContrast}:1
              {stockContrast < 4.5 ? " — fails AA" : ""}
            </p>
          </div>
        </Panel>
        <Panel label="Tasteful" hint="readable label, checked tokens">
          <div
            ref={tastefulRef}
            data-tasteful-theme={mode === "dark" ? "ink" : "studio"}
            className="tasteful-theme flex min-h-44 flex-col justify-center gap-4"
          >
            <button type="button" className="tasteful-press">
              Save changes
            </button>
            <ul className="space-y-1 font-mono text-xs text-muted-foreground">
              {theme.checks.slice(0, 3).map((item) => (
                <li key={item.name}>
                  {item.name}: {item.ratio}:1 {item.aa ? "pass" : "needs help"}
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">{accentNote(theme)}</p>
          </div>
        </Panel>
      </CompareGrid>
      <p className="mt-3 text-xs text-muted-foreground">
        Label contrast on the generated fill: {theme.checks[0]?.ratio}:1. Fill:{" "}
        {theme.accent}. Stock keeps the picker hex and white text even when that
        pair is unreadable.
      </p>
      <AgentInspector
        craftState={{
          accent,
          adjusted: theme.adjusted,
          hairline: theme.hairline,
        }}
      />
    </>
  )
}

export { AccentThemeDemo }
