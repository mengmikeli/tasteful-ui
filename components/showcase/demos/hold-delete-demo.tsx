"use client"

import * as React from "react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import { CompareGrid, Panel } from "@/components/showcase/demo-section"
import { Button } from "@/components/ui/button"
import { HoldToDeleteButton } from "@tasteful-ui/react"

function HoldDeleteDemo() {
  const [stockDeleted, setStockDeleted] = React.useState(false)
  const [tastefulKey, setTastefulKey] = React.useState(0)
  const [tastefulDeleted, setTastefulDeleted] = React.useState(false)

  return (
    <>
      <CompareGrid>
        <Panel
          label="Stock"
          hint="one click deletes immediately"
          align="center"
        >
          <div className="tasteful-compare-stack">
            <p className="tasteful-compare-copy">
              {stockDeleted
                ? "Project deleted."
                : "This removes the project and its history."}
            </p>
            <Button
              variant="destructive"
              className="w-full"
              onClick={() => setStockDeleted(true)}
              disabled={stockDeleted}
            >
              {stockDeleted ? "Deleted" : "Delete project"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 w-full"
              onClick={() => setStockDeleted(false)}
            >
              Reset
            </Button>
          </div>
        </Panel>
        <Panel
          label="Tasteful"
          hint="hold ~1s, drain if released early"
          align="center"
        >
          <div className="tasteful-compare-stack">
            <p className="tasteful-compare-copy">
              Hold until the fill completes. Release early and nothing happens.
            </p>
            <HoldToDeleteButton
              key={tastefulKey}
              idleLabel="Hold to delete project"
              doneLabel="Project deleted"
              onConfirm={() => setTastefulDeleted(true)}
            />
            <Button
              variant="outline"
              size="sm"
              shape="pill"
              className="h-8 w-full"
              onClick={() => {
                setTastefulDeleted(false)
                setTastefulKey((value) => value + 1)
              }}
            >
              Reset
            </Button>
          </div>
        </Panel>
      </CompareGrid>
      <AgentInspector craftState={{ stockDeleted, tastefulDeleted }} />
    </>
  )
}

export { HoldDeleteDemo }
