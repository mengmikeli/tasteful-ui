"use client"

import * as React from "react"

import { CompareGrid, Panel } from "@/components/showcase/demo-section"
import { DemoStages, type DemoBackdrop } from "@/components/showcase/demo-stage"

function Phase1Workbench({
  renderTasteful,
  renderStock,
  refractionToggle = false,
  backdrop = "clean",
  stockHint = "stock controls, no craft layer",
  tastefulHint = "same task, taste layer on",
}: {
  renderTasteful: (opts: { refraction: boolean }) => React.ReactNode
  renderStock: () => React.ReactNode
  refractionToggle?: boolean
  backdrop?: DemoBackdrop
  stockHint?: string
  tastefulHint?: string
}) {
  const [reducedMotion, setReducedMotion] = React.useState(false)
  const [reducedTransparency, setReducedTransparency] = React.useState(false)
  const [refraction, setRefraction] = React.useState(false)

  return (
    <div>
      <div className="tasteful-phase1-toolbar">
        <div className="tasteful-phase1-flags">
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
      <CompareGrid>
        <Panel
          label="Stock"
          hint={stockHint}
          toolbar={
            refractionToggle ? (
              <span
                className="tasteful-compare-toolbar-slot"
                aria-hidden="true"
              />
            ) : undefined
          }
        >
          <DemoStages
            backdrop={backdrop}
            reducedMotion={reducedMotion}
            reducedTransparency={reducedTransparency}
            render={renderStock}
          />
        </Panel>
        <Panel
          label="Tasteful"
          hint={tastefulHint}
          toolbar={
            refractionToggle ? (
              <button
                type="button"
                className="tasteful-phase1-flag"
                aria-pressed={refraction}
                onClick={() => setRefraction((value) => !value)}
              >
                Optical refraction
              </button>
            ) : undefined
          }
        >
          <DemoStages
            backdrop={backdrop}
            reducedMotion={reducedMotion}
            reducedTransparency={reducedTransparency}
            render={() => renderTasteful({ refraction })}
          />
        </Panel>
      </CompareGrid>
    </div>
  )
}

export { Phase1Workbench }
