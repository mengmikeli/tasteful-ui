"use client"

import * as React from "react"

import {
  DemoStages,
  type DemoBackdrop,
} from "@/components/showcase/demo-stage"

function Phase1Workbench({
  renderTasteful,
  renderStock,
  refractionToggle = false,
  backdrop = "clean",
}: {
  renderTasteful: (opts: { refraction: boolean }) => React.ReactNode
  renderStock: () => React.ReactNode
  refractionToggle?: boolean
  backdrop?: DemoBackdrop
}) {
  const [mode, setMode] = React.useState<"tasteful" | "stock">("tasteful")
  const [reducedMotion, setReducedMotion] = React.useState(false)
  const [reducedTransparency, setReducedTransparency] = React.useState(false)
  const [refraction, setRefraction] = React.useState(false)

  return (
    <div>
      <div className="tasteful-phase1-toolbar">
        <div
          className="tasteful-phase1-toggle"
          role="group"
          aria-label="Stock versus Tasteful"
        >
          <button
            type="button"
            aria-pressed={mode === "tasteful"}
            onClick={() => setMode("tasteful")}
          >
            Tasteful
          </button>
          <button
            type="button"
            aria-pressed={mode === "stock"}
            onClick={() => setMode("stock")}
          >
            Stock
          </button>
        </div>
        <div className="tasteful-phase1-flags">
          {refractionToggle && mode === "tasteful" ? (
            <button
              type="button"
              className="tasteful-phase1-flag"
              aria-pressed={refraction}
              onClick={() => setRefraction((value) => !value)}
            >
              Optical refraction
            </button>
          ) : null}
          <button
            type="button"
            className="tasteful-phase1-flag"
            aria-pressed={reducedMotion}
            onClick={() => setReducedMotion((value) => !value)}
          >
            Reduced motion
          </button>
          <button
            type="button"
            className="tasteful-phase1-flag"
            aria-pressed={reducedTransparency}
            onClick={() => setReducedTransparency((value) => !value)}
          >
            Reduced transparency
          </button>
        </div>
      </div>
      <DemoStages
        backdrop={backdrop}
        reducedMotion={reducedMotion}
        reducedTransparency={reducedTransparency}
        render={() =>
          mode === "stock" ? renderStock() : renderTasteful({ refraction })
        }
      />
    </div>
  )
}

export { Phase1Workbench }
