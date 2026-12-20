"use client"

import * as React from "react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import { CompareGrid, Panel } from "@/components/showcase/demo-section"
import { Button } from "@/components/ui/button"
import { TastefulToast } from "@/registry/tasteful/tasteful-toast"

function ToastDemo() {
  const [stockOpen, setStockOpen] = React.useState(false)
  const [tastefulOpen, setTastefulOpen] = React.useState(false)

  return (
    <>
      <CompareGrid>
        <Panel label="Stock" hint="timer keeps running, swipe up locks">
          <div className="relative flex min-h-44 flex-1 flex-col items-center justify-start gap-4 pt-4">
            <Button
              onClick={() => {
                setStockOpen(false)
                requestAnimationFrame(() => setStockOpen(true))
              }}
            >
              Show toast
            </Button>
            <div className="absolute inset-x-0 bottom-0 flex justify-center">
              <TastefulToast
                open={stockOpen}
                title="Link copied"
                pauseOnHover={false}
                friction={false}
                onOpenChange={setStockOpen}
              />
            </div>
          </div>
        </Panel>
        <Panel label="Tasteful" hint="pause on hover, rubber-band swipe">
          <div className="relative flex min-h-44 flex-1 flex-col items-center justify-start gap-4 pt-4">
            <Button
              onClick={() => {
                setTastefulOpen(false)
                requestAnimationFrame(() => setTastefulOpen(true))
              }}
            >
              Show toast
            </Button>
            <div className="absolute inset-x-0 bottom-0 flex justify-center">
              <TastefulToast
                open={tastefulOpen}
                title="Link copied"
                pauseOnHover
                friction
                onOpenChange={setTastefulOpen}
              />
            </div>
          </div>
        </Panel>
      </CompareGrid>
      <p className="mt-3 text-xs text-muted-foreground">
        Hover a toast to test the timer. Drag down to dismiss, or up to feel
        friction. Swipe uses bindDrag from @ui-sdk/core.
      </p>
      <AgentInspector craftState={{ stockOpen, tastefulOpen }} />
    </>
  )
}

export { ToastDemo }
