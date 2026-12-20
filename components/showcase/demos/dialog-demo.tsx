"use client"

import * as React from "react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import { CompareGrid, Panel } from "@/components/showcase/demo-section"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"

function MotionDialog({
  mode,
  slow,
}: {
  mode: "stock" | "tasteful"
  slow: boolean
}) {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Open dialog</DialogTrigger>
      <DialogContent
        className={
          mode === "stock"
            ? slow
              ? "stock-dialog tasteful-motion-slow"
              : "stock-dialog"
            : slow
              ? "tasteful-asymmetric-dialog tasteful-motion-slow"
              : "tasteful-asymmetric-dialog"
        }
      >
        <DialogHeader>
          <DialogTitle>Invite a teammate</DialogTitle>
          <DialogDescription>
            They get an email with a link to join this workspace.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <Button>Send invite</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function DialogDemo() {
  const [slow, setSlow] = React.useState(false)

  return (
    <>
      <div className="mb-4 flex items-center gap-2 text-sm">
        <Switch
          checked={slow}
          onCheckedChange={(next) => setSlow(next)}
          id="slow-mo"
        />
        <label htmlFor="slow-mo">0.5× slow motion</label>
      </div>
      <CompareGrid>
        <Panel label="Stock" hint="250ms in and out">
          <div className="flex flex-1 items-center justify-center">
            <MotionDialog mode="stock" slow={slow} />
          </div>
        </Panel>
        <Panel label="Tasteful" hint="250ms enter, 150ms exit">
          <div className="flex flex-1 items-center justify-center">
            <MotionDialog mode="tasteful" slow={slow} />
          </div>
        </Panel>
      </CompareGrid>
      <AgentInspector craftState={{ slowMotion: slow }} />
    </>
  )
}

export { DialogDemo }
