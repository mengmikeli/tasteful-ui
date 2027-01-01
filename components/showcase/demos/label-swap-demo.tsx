"use client"

import * as React from "react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import { CompareGrid, Panel } from "@/components/showcase/demo-section"
import { Button } from "@/components/ui/button"
import { StableLabelButton } from "@tasteful-ui/react"

const LABELS = ["Copy link", "Copied", "Add to cart", "Added"] as const

function Toolbar({
  children,
  shape = "default",
}: {
  children: React.ReactNode
  shape?: "default" | "pill"
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" shape={shape}>
        Ask AI
      </Button>
      {children}
      <Button variant="outline" shape={shape}>
        Save
      </Button>
      <Button variant="outline" shape={shape}>
        Cancel
      </Button>
    </div>
  )
}

function LabelSwapDemo() {
  const [stock, setStock] = React.useState(0)
  const [tasteful, setTasteful] = React.useState(0)

  return (
    <>
      <CompareGrid>
        <Panel
          label="Stock"
          hint="width follows the current label"
          align="center"
        >
          <Toolbar>
            <Button
              onClick={() => setStock((value) => (value + 1) % LABELS.length)}
            >
              {LABELS[stock]}
            </Button>
          </Toolbar>
        </Panel>
        <Panel
          label="Tasteful"
          hint="all labels share one grid cell"
          align="center"
        >
          <Toolbar shape="pill">
            <StableLabelButton
              labels={LABELS}
              index={tasteful}
              onIndexChange={setTasteful}
            />
          </Toolbar>
        </Panel>
      </CompareGrid>
      <AgentInspector
        craftState={{ stock: LABELS[stock], tasteful: LABELS[tasteful] }}
      />
    </>
  )
}

export { LabelSwapDemo }
