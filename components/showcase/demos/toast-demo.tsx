"use client"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import {
  CompareGrid,
  CompareNote,
  Panel,
} from "@/components/showcase/demo-section"
import { Button } from "@/components/ui/button"
import {
  Toaster as StockToaster,
  toast as stockToast,
} from "@/components/ui/toast"
import { PressSpringButton, Toaster, toast } from "@tasteful-ui/react"

function ToastDemo() {
  return (
    <>
      <CompareGrid>
        <Panel label="Stock" hint="timer keeps running" align="center">
          <div className="flex flex-col items-center justify-center gap-4">
            <Button onClick={() => stockToast("Link copied")}>
              Show toast
            </Button>
            <span className="tasteful-compare-toast-slot" aria-hidden="true" />
          </div>
        </Panel>
        <Panel
          label="Tasteful"
          hint="pause on hover, rubber-band swipe"
          align="center"
        >
          <div className="flex flex-col items-center justify-center gap-4">
            <PressSpringButton
              onClick={() =>
                toast("Link copied", {
                  action: { label: "Undo", onClick: () => toast("Undo") },
                })
              }
            >
              Show toast
            </PressSpringButton>
            <PressSpringButton
              className="tasteful-press-secondary"
              onClick={() => toast("Could not save", { variant: "error" })}
            >
              Error toast
            </PressSpringButton>
          </div>
        </Panel>
      </CompareGrid>
      <CompareNote>
        Hover a toast to pause the timer. Drag down to dismiss, or up to feel
        friction. Error toasts last 1600ms longer.
      </CompareNote>
      <StockToaster />
      <Toaster />
      <AgentInspector craftState={{ toast: "imperative" }} />
    </>
  )
}

export { ToastDemo }
